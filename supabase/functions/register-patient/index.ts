import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 10;
const ENDPOINT_NAME = "register-patient";

// PDF magic bytes check
const PDF_MAGIC_BYTES = [0x25, 0x50, 0x44, 0x46]; // %PDF

function getClientIP(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIP = req.headers.get("x-real-ip");
  if (realIP) {
    return realIP;
  }
  return "unknown";
}

// Persistent rate limiting using Supabase database
async function checkRateLimitPersistent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  clientIP: string
): Promise<{ allowed: boolean; retryAfter?: number }> {
  const now = new Date();
  const windowStart = new Date(now.getTime() - RATE_LIMIT_WINDOW_MS);

  try {
    // Check if there's an existing rate limit record
    const { data: existing, error: fetchError } = await supabase
      .from("rate_limits")
      .select("*")
      .eq("identifier", clientIP)
      .eq("endpoint", ENDPOINT_NAME)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      // PGRST116 = no rows returned
      console.error("Rate limit fetch error:", fetchError.code);
      // On error, allow the request but log the issue
      return { allowed: true };
    }

    if (!existing) {
      // No record exists, create one
      const { error: insertError } = await supabase
        .from("rate_limits")
        .insert({
          identifier: clientIP,
          endpoint: ENDPOINT_NAME,
          request_count: 1,
          window_start: now.toISOString(),
        });

      if (insertError) {
        console.error("Rate limit insert error:", insertError.code);
      }
      return { allowed: true };
    }

    const recordWindowStart = new Date(existing.window_start);

    // Check if the window has expired
    if (recordWindowStart < windowStart) {
      // Reset the window
      const { error: updateError } = await supabase
        .from("rate_limits")
        .update({
          request_count: 1,
          window_start: now.toISOString(),
        })
        .eq("id", existing.id);

      if (updateError) {
        console.error("Rate limit reset error:", updateError.code);
      }
      return { allowed: true };
    }

    // Check if limit exceeded
    if (existing.request_count >= MAX_REQUESTS_PER_WINDOW) {
      const retryAfter = Math.ceil(
        (recordWindowStart.getTime() + RATE_LIMIT_WINDOW_MS - now.getTime()) / 1000
      );
      return { allowed: false, retryAfter: Math.max(1, retryAfter) };
    }

    // Increment the counter
    const { error: incrementError } = await supabase
      .from("rate_limits")
      .update({
        request_count: existing.request_count + 1,
      })
      .eq("id", existing.id);

    if (incrementError) {
      console.error("Rate limit increment error:", incrementError.code);
    }
    return { allowed: true };
  } catch (error) {
    console.error("Rate limit check failed");
    // On error, allow the request
    return { allowed: true };
  }
}

// Cleanup old rate limit records (called periodically)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function cleanupRateLimits(supabase: any) {
  try {
    await supabase.rpc("cleanup_rate_limits");
  } catch (error) {
    console.error("Rate limit cleanup failed");
  }
}

interface PatientData {
  first_name: string;
  last_name: string;
  phone: string;
  email?: string | null;
  id_number?: string | null;
  date_of_birth?: string | null;
  gender?: string | null;
  address?: string | null;
  title?: string | null;
  occupation?: string | null;
  home_language?: string | null;
  marital_status?: string | null;
  tel_home?: string | null;
  tel_business?: string | null;
  account_number?: string | null;
  medical_aid_name?: string | null;
  medical_aid_number?: string | null;
  medical_aid_member_name?: string | null;
  medical_aid_member_id?: string | null;
  medical_aid_tel_home?: string | null;
  medical_aid_tel_business?: string | null;
  medical_aid_cell?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  emergency_contact_relationship?: string | null;
  emergency_contact_address?: string | null;
  emergency_contact_code?: string | null;
  emergency_contact_tel_home?: string | null;
  emergency_contact_tel_business?: string | null;
  account_holder_name?: string | null;
  account_holder_id?: string | null;
  account_holder_phone?: string | null;
  account_holder_title?: string | null;
  account_holder_home_address?: string | null;
  account_holder_home_code?: string | null;
  account_holder_postal_address?: string | null;
  account_holder_postal_code?: string | null;
  account_holder_employer?: string | null;
  account_holder_work_address?: string | null;
  account_holder_work_code?: string | null;
  account_holder_tel_home?: string | null;
  account_holder_tel_business?: string | null;
  account_holder_email?: string | null;
  referred_by_name?: string | null;
  referred_by_tel?: string | null;
  family_members?: FamilyMember[] | null;
  allergies?: string[] | null;
  chronic_conditions?: string[] | null;
  notes?: string | null;
}

interface FamilyMember {
  name?: string;
  relationship?: string;
  id_number?: string;
  date_of_birth?: string;
}

interface DocumentData {
  file_name: string;
  file_type: string;
  file_url: string;
}

interface PdfUploadData {
  file_name: string;
  pdf_base64: string;
}

interface AppointmentData {
  service_name: string;
  department: "general" | "skincare" | "iv_drip";
  appointment_date: string;
  appointment_time: string;
}

// Enhanced string sanitization - removes control characters and trims
function sanitizeString(value: string | null | undefined, maxLength: number = 255): string | null {
  if (!value) return null;
  // Remove control characters (except newlines/tabs for notes fields)
  const cleaned = value.toString()
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLength);
  return cleaned || null;
}

// Stricter phone validation - digits, spaces, plus, dashes only
function validatePhone(phone: string): boolean {
  // Remove all whitespace for validation
  const normalized = phone.replace(/\s/g, '');
  // Must be 7-15 digits, optionally starting with +
  const phoneRegex = /^\+?[\d\-()]{7,20}$/;
  if (!phoneRegex.test(normalized)) return false;
  // Must have at least 7 actual digits
  const digitCount = (normalized.match(/\d/g) || []).length;
  return digitCount >= 7 && digitCount <= 15;
}

// Enhanced email validation
function validateEmail(email: string | null | undefined): boolean {
  if (!email) return true;
  const trimmed = email.trim();
  if (trimmed.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(trimmed);
}

function validateDepartment(dept: string): boolean {
  return ["general", "skincare", "iv_drip"].includes(dept);
}

// Validate date format (YYYY-MM-DD)
function validateDate(date: string | null | undefined): boolean {
  if (!date) return true;
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) return false;
  const parsed = new Date(date);
  return !isNaN(parsed.getTime());
}

// Validate time format (HH:MM or HH:MM:SS)
function validateTime(time: string | null | undefined): boolean {
  if (!time) return true;
  const timeRegex = /^\d{2}:\d{2}(:\d{2})?$/;
  return timeRegex.test(time);
}

// Validate family members array
function validateFamilyMembers(members: unknown): FamilyMember[] | null {
  if (!members) return null;
  if (!Array.isArray(members)) return null;
  // Limit to max 10 family members
  const limited = members.slice(0, 10);
  return limited.map(member => ({
    name: sanitizeString(member?.name, 100) || '',
    relationship: sanitizeString(member?.relationship, 50) || '',
    id_number: sanitizeString(member?.id_number, 20) || '',
    date_of_birth: member?.date_of_birth && validateDate(member.date_of_birth) ? member.date_of_birth : '',
  })).filter(m => m.name || m.relationship); // Only keep members with some data
}

// Validate string array (allergies, conditions)
function validateStringArray(arr: unknown, maxItems: number = 20, maxItemLength: number = 100): string[] | null {
  if (!arr) return null;
  if (!Array.isArray(arr)) return null;
  return arr
    .slice(0, maxItems)
    .map(item => sanitizeString(String(item), maxItemLength))
    .filter((item): item is string => item !== null);
}

// Validate PDF magic bytes
function validatePdfBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 4) return false;
  // Check for %PDF magic bytes at start
  for (let i = 0; i < PDF_MAGIC_BYTES.length; i++) {
    if (bytes[i] !== PDF_MAGIC_BYTES[i]) return false;
  }
  return true;
}

// Helper to decode base64 to Uint8Array
function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Log audit event
async function logAuditEvent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  action: string,
  tableName: string,
  recordId: string | null,
  details: Record<string, unknown> = {},
  ipAddress: string | null = null
) {
  try {
    await supabase.rpc("log_audit_event", {
      _user_id: null, // Public registration, no user
      _action: action,
      _table_name: tableName,
      _record_id: recordId,
      _details: details,
      _ip_address: ipAddress,
    });
  } catch (error) {
    console.error("Audit log failed");
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  // Cleanup old rate limits periodically (1% chance per request)
  if (Math.random() < 0.01) {
    cleanupRateLimits(supabase);
  }

  try {
    const clientIP = getClientIP(req);
    
    // Use persistent rate limiting
    const rateLimitResult = await checkRateLimitPersistent(supabase, clientIP);
    
    if (!rateLimitResult.allowed) {
      console.warn("Rate limit exceeded for IP:", clientIP.slice(-8));
      await logAuditEvent(supabase, "rate_limit_exceeded", "patients", null, { endpoint: ENDPOINT_NAME }, clientIP);
      return new Response(
        JSON.stringify({ 
          error: "Too many registration attempts. Please try again later.",
          retryAfter: rateLimitResult.retryAfter 
        }),
        { 
          status: 429, 
          headers: { 
            ...corsHeaders, 
            "Content-Type": "application/json",
            "Retry-After": String(rateLimitResult.retryAfter)
          } 
        }
      );
    }

    const { patient, document, pdf_upload, appointment } = await req.json() as {
      patient: PatientData;
      document?: DocumentData;
      pdf_upload?: PdfUploadData;
      appointment?: AppointmentData;
    };

    // Enhanced input sanitization
    const sanitizedPatient = {
      ...patient,
      first_name: sanitizeString(patient.first_name, 100),
      last_name: sanitizeString(patient.last_name, 100),
      phone: sanitizeString(patient.phone, 20),
      email: sanitizeString(patient.email, 255),
      id_number: sanitizeString(patient.id_number, 20),
      address: sanitizeString(patient.address, 500),
      title: sanitizeString(patient.title, 20),
      occupation: sanitizeString(patient.occupation, 100),
      home_language: sanitizeString(patient.home_language, 50),
      marital_status: sanitizeString(patient.marital_status, 20),
      tel_home: sanitizeString(patient.tel_home, 20),
      tel_business: sanitizeString(patient.tel_business, 20),
      account_number: sanitizeString(patient.account_number, 50),
      medical_aid_name: sanitizeString(patient.medical_aid_name, 100),
      medical_aid_number: sanitizeString(patient.medical_aid_number, 50),
      medical_aid_member_name: sanitizeString(patient.medical_aid_member_name, 100),
      medical_aid_member_id: sanitizeString(patient.medical_aid_member_id, 50),
      medical_aid_tel_home: sanitizeString(patient.medical_aid_tel_home, 20),
      medical_aid_tel_business: sanitizeString(patient.medical_aid_tel_business, 20),
      medical_aid_cell: sanitizeString(patient.medical_aid_cell, 20),
      emergency_contact_name: sanitizeString(patient.emergency_contact_name, 100),
      emergency_contact_phone: sanitizeString(patient.emergency_contact_phone, 20),
      emergency_contact_relationship: sanitizeString(patient.emergency_contact_relationship, 50),
      emergency_contact_address: sanitizeString(patient.emergency_contact_address, 500),
      emergency_contact_code: sanitizeString(patient.emergency_contact_code, 10),
      emergency_contact_tel_home: sanitizeString(patient.emergency_contact_tel_home, 20),
      emergency_contact_tel_business: sanitizeString(patient.emergency_contact_tel_business, 20),
      account_holder_name: sanitizeString(patient.account_holder_name, 100),
      account_holder_id: sanitizeString(patient.account_holder_id, 20),
      account_holder_phone: sanitizeString(patient.account_holder_phone, 20),
      account_holder_title: sanitizeString(patient.account_holder_title, 20),
      account_holder_home_address: sanitizeString(patient.account_holder_home_address, 500),
      account_holder_home_code: sanitizeString(patient.account_holder_home_code, 10),
      account_holder_postal_address: sanitizeString(patient.account_holder_postal_address, 500),
      account_holder_postal_code: sanitizeString(patient.account_holder_postal_code, 10),
      account_holder_employer: sanitizeString(patient.account_holder_employer, 100),
      account_holder_work_address: sanitizeString(patient.account_holder_work_address, 500),
      account_holder_work_code: sanitizeString(patient.account_holder_work_code, 10),
      account_holder_tel_home: sanitizeString(patient.account_holder_tel_home, 20),
      account_holder_tel_business: sanitizeString(patient.account_holder_tel_business, 20),
      account_holder_email: sanitizeString(patient.account_holder_email, 255),
      referred_by_name: sanitizeString(patient.referred_by_name, 100),
      referred_by_tel: sanitizeString(patient.referred_by_tel, 20),
      family_members: validateFamilyMembers(patient.family_members),
      allergies: validateStringArray(patient.allergies),
      chronic_conditions: validateStringArray(patient.chronic_conditions),
      notes: sanitizeString(patient.notes, 2000),
      gender: sanitizeString(patient.gender, 20),
      date_of_birth: patient.date_of_birth && validateDate(patient.date_of_birth) ? patient.date_of_birth : null,
    };

    console.log("Received registration request:", { 
      hasPatient: !!sanitizedPatient.first_name,
      hasDocument: !!document,
      hasPdfUpload: !!pdf_upload,
      hasAppointment: !!appointment,
      timestamp: new Date().toISOString()
    });

    if (!sanitizedPatient.first_name || !sanitizedPatient.last_name || !sanitizedPatient.phone) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required fields: first_name, last_name, and phone are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!validatePhone(sanitizedPatient.phone)) {
      return new Response(
        JSON.stringify({ error: "Invalid phone number format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!validateEmail(sanitizedPatient.email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (appointment) {
      if (!validateDepartment(appointment.department)) {
        return new Response(
          JSON.stringify({ error: "Invalid department" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (!validateDate(appointment.appointment_date)) {
        return new Response(
          JSON.stringify({ error: "Invalid appointment date format" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (!validateTime(appointment.appointment_time)) {
        return new Response(
          JSON.stringify({ error: "Invalid appointment time format" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // Handle PDF upload if provided (server-side upload using service role)
    let uploadedFileUrl: string | null = null;
    if (pdf_upload && pdf_upload.pdf_base64 && pdf_upload.file_name) {
      try {
        // Validate base64 size (max 5MB after decoding)
        const estimatedSize = (pdf_upload.pdf_base64.length * 3) / 4;
        if (estimatedSize > 5 * 1024 * 1024) {
          console.warn("PDF file too large, skipping upload");
        } else {
          const pdfBytes = base64ToUint8Array(pdf_upload.pdf_base64);
          
          // Validate PDF magic bytes
          if (!validatePdfBytes(pdfBytes)) {
            console.warn("Invalid PDF format, skipping upload");
          } else {
            // Sanitize filename
            const safeFileName = sanitizeString(pdf_upload.file_name, 100)
              ?.replace(/[^a-zA-Z0-9._-]/g, '_') || 'medical-form.pdf';
            const filePath = `medical-forms/${safeFileName}`;
            
            const { error: uploadError } = await supabase.storage
              .from("sandmedic-storage")
              .upload(filePath, pdfBytes, {
                contentType: "application/pdf",
                upsert: false,
              });

            if (uploadError) {
              console.error("Storage upload error:", { code: uploadError.message });
            } else {
              const { data: urlData } = supabase.storage
                .from("sandmedic-storage")
                .getPublicUrl(filePath);
              uploadedFileUrl = urlData.publicUrl;
              console.log("PDF uploaded successfully");
            }
          }
        }
      } catch (uploadErr) {
        console.error("PDF upload processing error");
        // Continue without the file - don't fail the registration
      }
    }

    const { data: existingPatient } = await supabase
      .from("patients")
      .select("id")
      .eq("phone", sanitizedPatient.phone)
      .maybeSingle();

    let patientId: string;

    if (existingPatient) {
      patientId = existingPatient.id;
      console.log("Found existing patient, updating");
      
      const { error: updateError } = await supabase
        .from("patients")
        .update({
          ...sanitizedPatient,
          updated_at: new Date().toISOString(),
        })
        .eq("id", patientId);

      if (updateError) {
        console.error("Patient update error:", { code: updateError.code, hint: updateError.hint });
        return new Response(
          JSON.stringify({ error: "Failed to update patient record" }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      // Log patient update
      await logAuditEvent(supabase, "patient_updated", "patients", patientId, 
        { source: "public_registration" }, clientIP);
    } else {
      const { data: patientData, error: patientError } = await supabase
        .from("patients")
        .insert(sanitizedPatient)
        .select("id")
        .single();

      if (patientError) {
        console.error("Patient insert error:", { code: patientError.code, hint: patientError.hint });
        return new Response(
          JSON.stringify({ error: "Failed to create patient record" }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      patientId = patientData.id;
      console.log("Created new patient record");
      
      // Log patient creation
      await logAuditEvent(supabase, "patient_created", "patients", patientId, 
        { source: "public_registration" }, clientIP);
    }

    // If we uploaded a file, create document record
    if (uploadedFileUrl && pdf_upload) {
      const { error: docError } = await supabase
        .from("documents")
        .insert({
          file_name: `Medical Form - ${sanitizedPatient.first_name} ${sanitizedPatient.last_name}`,
          file_type: "application/pdf",
          file_url: uploadedFileUrl,
          patient_id: patientId,
        });

      if (docError) {
        console.error("Document insert error:", { code: docError.code });
      } else {
        console.log("Document record created");
        await logAuditEvent(supabase, "document_created", "documents", null, 
          { patient_id: patientId, source: "public_registration" }, clientIP);
      }
    }
    // Legacy: If document data provided directly (with URL already)
    else if (document) {
      const { error: docError } = await supabase
        .from("documents")
        .insert({
          ...document,
          patient_id: patientId,
        });

      if (docError) {
        console.error("Document insert error:", { code: docError.code });
      } else {
        console.log("Document linked to patient");
      }
    }

    let appointmentId: string | null = null;
    if (appointment) {
      const { data: appointmentData, error: appointmentError } = await supabase
        .from("appointments")
        .insert({
          patient_id: patientId,
          service_name: sanitizeString(appointment.service_name, 100),
          department: appointment.department,
          appointment_date: appointment.appointment_date,
          appointment_time: appointment.appointment_time,
          status: "booked",
        })
        .select("id")
        .single();

      if (appointmentError) {
        console.error("Appointment insert error:", { code: appointmentError.code });
      } else {
        appointmentId = appointmentData.id;
        console.log("Created appointment");
        await logAuditEvent(supabase, "appointment_created", "appointments", appointmentId, 
          { patient_id: patientId, source: "public_registration" }, clientIP);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        patient_id: patientId,
        appointment_id: appointmentId,
        file_uploaded: !!uploadedFileUrl,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Unexpected error occurred");
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
