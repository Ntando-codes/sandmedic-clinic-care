import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface PatientData {
  first_name: string;
  last_name: string;
  phone: string;
  email?: string;
  id_number?: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  medical_aid_name?: string;
  medical_aid_number?: string;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relationship?: string;
  allergies?: string[];
  chronic_conditions?: string[];
  notes?: string;
}

interface DocumentData {
  file_name: string;
  file_type: string;
  file_url: string;
}

interface AppointmentData {
  service_name: string;
  department: "general" | "skincare" | "iv_drip";
  appointment_date: string;
  appointment_time: string;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // Use service role to bypass RLS for this operation
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { patient, document, appointment } = await req.json() as {
      patient: PatientData;
      document?: DocumentData;
      appointment?: AppointmentData;
    };

    console.log("Received registration request:", { 
      patient: { ...patient, phone: patient.phone?.slice(-4) }, 
      hasDocument: !!document,
      hasAppointment: !!appointment 
    });

    // Validate required fields
    if (!patient.first_name || !patient.last_name || !patient.phone) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check if patient already exists by phone
    const { data: existingPatient } = await supabase
      .from("patients")
      .select("id")
      .eq("phone", patient.phone)
      .maybeSingle();

    let patientId: string;

    if (existingPatient) {
      // Update existing patient
      patientId = existingPatient.id;
      console.log("Found existing patient:", patientId);
      
      const { error: updateError } = await supabase
        .from("patients")
        .update({
          ...patient,
          updated_at: new Date().toISOString(),
        })
        .eq("id", patientId);

      if (updateError) {
        console.error("Patient update error:", updateError);
        return new Response(
          JSON.stringify({ error: updateError.message }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    } else {
      // Insert new patient
      const { data: patientData, error: patientError } = await supabase
        .from("patients")
        .insert(patient)
        .select("id")
        .single();

      if (patientError) {
        console.error("Patient insert error:", patientError);
        return new Response(
          JSON.stringify({ error: patientError.message }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      patientId = patientData.id;
      console.log("Created new patient:", patientId);
    }

    // If document data provided, create document record linked to patient
    if (document) {
      const { error: docError } = await supabase
        .from("documents")
        .insert({
          ...document,
          patient_id: patientId,
        });

      if (docError) {
        console.error("Document insert error:", docError);
        // Don't fail the whole request, patient was created
      } else {
        console.log("Document linked to patient");
      }
    }

    // If appointment data provided, create appointment record
    let appointmentId: string | null = null;
    if (appointment) {
      const { data: appointmentData, error: appointmentError } = await supabase
        .from("appointments")
        .insert({
          patient_id: patientId,
          service_name: appointment.service_name,
          department: appointment.department,
          appointment_date: appointment.appointment_date,
          appointment_time: appointment.appointment_time,
          status: "booked",
        })
        .select("id")
        .single();

      if (appointmentError) {
        console.error("Appointment insert error:", appointmentError);
        // Don't fail the whole request, patient was created
      } else {
        appointmentId = appointmentData.id;
        console.log("Created appointment:", appointmentId);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        patient_id: patientId,
        appointment_id: appointmentId,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Unexpected error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
