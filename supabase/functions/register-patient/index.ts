import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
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

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // Use service role to bypass RLS for this operation
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { patient, document } = await req.json() as {
      patient: PatientData;
      document?: DocumentData;
    };

    // Validate required fields
    if (!patient.first_name || !patient.last_name || !patient.phone) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Insert patient and get ID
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

    // If document data provided, create document record linked to patient
    if (document && patientData?.id) {
      const { error: docError } = await supabase
        .from("documents")
        .insert({
          ...document,
          patient_id: patientData.id,
        });

      if (docError) {
        console.error("Document insert error:", docError);
        // Don't fail the whole request, patient was created
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        patient_id: patientData.id 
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
