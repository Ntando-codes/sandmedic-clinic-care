import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Simple in-memory rate limiter (resets on function cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 10; // Max 10 registrations per IP per 15 minutes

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

function checkRateLimit(clientIP: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const record = rateLimitMap.get(clientIP);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(clientIP, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    return { allowed: false, retryAfter };
  }

  record.count++;
  return { allowed: true };
}

function cleanupRateLimitMap() {
  const now = Date.now();
  for (const [ip, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) {
      rateLimitMap.delete(ip);
    }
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
  family_members?: any[] | null;
  allergies?: string[] | null;
  chronic_conditions?: string[] | null;
  notes?: string | null;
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

function sanitizeString(value: string | null | undefined, maxLength: number = 255): string | null {
  if (!value) return null;
  return value.toString().trim().slice(0, maxLength);
}

function validatePhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\+\-\(\)]{7,20}$/;
  return phoneRegex.test(phone);
}

function validateEmail(email: string | null | undefined): boolean {
  if (!email) return true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateDepartment(dept: string): boolean {
  return ["general", "skincare", "iv_drip"].includes(dept);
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

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  cleanupRateLimitMap();

  try {
    const clientIP = getClientIP(req);
    const rateLimitResult = checkRateLimit(clientIP);
    
    if (!rateLimitResult.allowed) {
      console.warn("Rate limit exceeded for IP:", clientIP.slice(-8));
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

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { patient, document, pdf_upload, appointment } = await req.json() as {
      patient: PatientData;
      document?: DocumentData;
      pdf_upload?: PdfUploadData;
      appointment?: AppointmentData;
    };

    const sanitizedPatient = {
      ...patient,
      first_name: sanitizeString(patient.first_name, 100),
      last_name: sanitizeString(patient.last_name, 100),
      phone: sanitizeString(patient.phone, 20),
      email: sanitizeString(patient.email, 255),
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

    if (appointment && !validateDepartment(appointment.department)) {
      return new Response(
        JSON.stringify({ error: "Invalid department" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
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
          const filePath = `medical-forms/${pdf_upload.file_name}`;
          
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
