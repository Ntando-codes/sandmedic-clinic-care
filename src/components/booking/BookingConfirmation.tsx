import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Calendar, Clock, DollarSign, CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { generateMedicalFormPDF } from "@/lib/pdfGenerator";
import type { Database } from "@/integrations/supabase/types";

type DepartmentType = Database["public"]["Enums"]["department_type"];

interface Service {
  id: string;
  name: string;
  price: number;
  duration_minutes: number | null;
}

interface BookingConfirmationProps {
  department: DepartmentType;
  service: Service;
  date: Date;
  time: string;
}

export function BookingConfirmation({ department, service, date, time }: BookingConfirmationProps) {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    id_number: "",
    date_of_birth: "",
    gender: "",
    address: "",
    medical_aid_name: "",
    medical_aid_number: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
    emergency_contact_relationship: "",
    allergies: "",
    chronic_conditions: "",
    notes: "",
    consent: false,
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      // 1. Generate PDF first
      const pdfBlob = generateMedicalFormPDF({
        ...data,
        service_name: service.name,
        appointment_date: format(date, "yyyy-MM-dd"),
        appointment_time: time,
        department,
      });

      // 2. Convert PDF blob to base64 for server-side upload
      const pdfBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(pdfBlob);
      });

      const fileName = `${data.phone.replace(/\D/g, "")}_${format(date, "yyyyMMdd")}_${Date.now()}.pdf`;

      // 3. Register patient and upload PDF via edge function
      const patientPayload = {
        first_name: data.first_name,
        last_name: data.last_name,
        phone: data.phone,
        email: data.email || null,
        id_number: data.id_number || null,
        date_of_birth: data.date_of_birth || null,
        gender: data.gender || null,
        address: data.address || null,
        medical_aid_name: data.medical_aid_name || null,
        medical_aid_number: data.medical_aid_number || null,
        emergency_contact_name: data.emergency_contact_name || null,
        emergency_contact_phone: data.emergency_contact_phone || null,
        emergency_contact_relationship: data.emergency_contact_relationship || null,
        allergies: data.allergies ? data.allergies.split(",").map((a) => a.trim()) : null,
        chronic_conditions: data.chronic_conditions
          ? data.chronic_conditions.split(",").map((c) => c.trim())
          : null,
        notes: data.notes || null,
      };

      // Send PDF to edge function for server-side upload
      const pdfUploadPayload = {
        file_name: fileName,
        pdf_base64: pdfBase64,
      };

      const { data: result, error } = await supabase.functions.invoke("register-patient", {
        body: {
          patient: patientPayload,
          pdf_upload: pdfUploadPayload,
        },
      });

      if (error) throw error;
      if (result?.error) throw new Error(result.error);

      // Send booking notification to webhook for n8n
      await supabase.functions.invoke("booking-webhook", {
        body: {
          patient: {
            first_name: data.first_name,
            last_name: data.last_name,
            phone: data.phone,
            email: data.email || null,
          },
          appointment: {
            service_name: service.name,
            department,
            date: format(date, "yyyy-MM-dd"),
            time,
            price: service.price,
          },
          submitted_at: new Date().toISOString(),
        },
      });

      return { success: true, patient_id: result.patient_id };
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Booking Submitted!",
        description: "We will contact you to confirm your appointment.",
      });
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.first_name || !formData.last_name || !formData.phone) {
      toast({
        title: "Please fill required fields",
        description: "First name, last name, and phone are required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.consent) {
      toast({
        title: "Consent required",
        description: "Please agree to the terms and conditions",
        variant: "destructive",
      });
      return;
    }

    bookingMutation.mutate(formData);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    }).format(price);
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <CardContent className="py-12">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h2 className="font-serif text-2xl text-foreground mb-4">
            Booking Request Received!
          </h2>
          <p className="text-muted-foreground mb-6">
            Thank you for booking with SandMedic Healthcare. We will contact you shortly to confirm your appointment.
          </p>
          <div className="bg-muted p-4 rounded-lg mb-6">
            <p className="font-medium">{service.name}</p>
            <p className="text-sm text-muted-foreground">
              {format(date, "EEEE, MMMM d, yyyy")} at {time}
            </p>
          </div>
          <Button onClick={() => navigate("/")}>
            Return to Home
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl text-foreground">
        Complete Your Booking
      </h2>

      {/* Booking Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Appointment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Badge variant="secondary" className="gap-1">
              {department.replace("_", " ")}
            </Badge>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              {format(date, "EEEE, MMMM d, yyyy")}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              {time}
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              {formatPrice(service.price)}
            </div>
          </div>
          <p className="mt-2 font-medium">{service.name}</p>
        </CardContent>
      </Card>

      {/* Medical Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Patient Information</CardTitle>
          <CardDescription>
            Please fill in your details. Fields marked with * are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="font-medium text-sm text-muted-foreground">Personal Details</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first_name">First Name *</Label>
                  <Input
                    id="first_name"
                    value={formData.first_name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, first_name: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">Last Name *</Label>
                  <Input
                    id="last_name"
                    value={formData.last_name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, last_name: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="id_number">ID Number</Label>
                  <Input
                    id="id_number"
                    value={formData.id_number}
                    onChange={(e) => setFormData((prev) => ({ ...prev, id_number: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date_of_birth">Date of Birth</Label>
                  <Input
                    id="date_of_birth"
                    type="date"
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date_of_birth: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, gender: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                  rows={2}
                />
              </div>
            </div>

            {/* Medical Aid */}
            <div className="space-y-4">
              <h3 className="font-medium text-sm text-muted-foreground">Medical Aid (if applicable)</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="medical_aid_name">Medical Aid Name</Label>
                  <Input
                    id="medical_aid_name"
                    value={formData.medical_aid_name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, medical_aid_name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="medical_aid_number">Member Number</Label>
                  <Input
                    id="medical_aid_number"
                    value={formData.medical_aid_number}
                    onChange={(e) => setFormData((prev) => ({ ...prev, medical_aid_number: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
              <h3 className="font-medium text-sm text-muted-foreground">Emergency Contact</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_name">Name</Label>
                  <Input
                    id="emergency_contact_name"
                    value={formData.emergency_contact_name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, emergency_contact_name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_phone">Phone</Label>
                  <Input
                    id="emergency_contact_phone"
                    type="tel"
                    value={formData.emergency_contact_phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, emergency_contact_phone: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_relationship">Relationship</Label>
                  <Input
                    id="emergency_contact_relationship"
                    value={formData.emergency_contact_relationship}
                    onChange={(e) => setFormData((prev) => ({ ...prev, emergency_contact_relationship: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Medical History */}
            <div className="space-y-4">
              <h3 className="font-medium text-sm text-muted-foreground">Medical History</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies (comma separated)</Label>
                  <Input
                    id="allergies"
                    value={formData.allergies}
                    onChange={(e) => setFormData((prev) => ({ ...prev, allergies: e.target.value }))}
                    placeholder="e.g., Penicillin, Peanuts"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="chronic_conditions">Chronic Conditions (comma separated)</Label>
                  <Input
                    id="chronic_conditions"
                    value={formData.chronic_conditions}
                    onChange={(e) => setFormData((prev) => ({ ...prev, chronic_conditions: e.target.value }))}
                    placeholder="e.g., Diabetes, Hypertension"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                  placeholder="Any additional information we should know..."
                />
              </div>
            </div>

            {/* Consent */}
            <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
              <Checkbox
                id="consent"
                checked={formData.consent}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, consent: checked as boolean }))
                }
              />
              <label htmlFor="consent" className="text-sm text-muted-foreground">
                I consent to the collection and processing of my personal and medical information for the purpose of receiving healthcare services at SandMedic Healthcare. I understand that my information will be kept confidential and secure.
              </label>
            </div>

            <Button type="submit" className="w-full" disabled={bookingMutation.isPending}>
              {bookingMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Confirm Booking
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
