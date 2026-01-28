import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { format, isWeekend, isBefore, startOfDay } from "date-fns";
import { ArrowRight, ArrowLeft, Clock, DollarSign, CheckCircle, Loader2, Calendar as CalendarIcon } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { generateMedicalFormPDF } from "@/lib/pdfGenerator";
import type { Database } from "@/integrations/supabase/types";

type DepartmentType = Database["public"]["Enums"]["department_type"];

interface Service {
  id: string;
  name: string;
  description: string | null;
  price: number;
  duration_minutes: number | null;
  department: DepartmentType;
}

const departments = [
  { id: "general" as DepartmentType, name: "General Consultation", color: "bg-blue-100 text-blue-800" },
  { id: "skincare" as DepartmentType, name: "Skincare & Aesthetic", color: "bg-pink-100 text-pink-800" },
  { id: "iv_drip" as DepartmentType, name: "IV Drip Clinic", color: "bg-green-100 text-green-800" },
];

// Time slots from 8 AM to 5 PM
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 8; hour < 17; hour++) {
    for (let min = 0; min < 60; min += 30) {
      slots.push(`${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`);
    }
  }
  return slots;
};

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  // Fetch all active services
  const { data: services, isLoading: servicesLoading } = useQuery({
    queryKey: ["all-services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("department")
        .order("name");
      if (error) throw error;
      return data as Service[];
    },
  });

  // Fetch booked appointments for selected date
  const { data: bookedSlots } = useQuery({
    queryKey: ["booked-slots", selectedDate && format(selectedDate, "yyyy-MM-dd")],
    queryFn: async () => {
      if (!selectedDate) return [];
      const { data, error } = await supabase
        .from("appointments")
        .select("appointment_time")
        .eq("appointment_date", format(selectedDate, "yyyy-MM-dd"))
        .neq("status", "cancelled");
      if (error) throw error;
      return data.map((a) => a.appointment_time.slice(0, 5));
    },
    enabled: !!selectedDate,
  });

  const timeSlots = generateTimeSlots();
  const bookedSet = new Set(bookedSlots || []);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleProceedToForm = () => {
    if (selectedDate && selectedTime) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setSelectedService(null);
      setSelectedDate(undefined);
      setSelectedTime(null);
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    } else if (step === 4) {
      setStep(3);
    }
  };

  const handleReviewBooking = () => {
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
    setStep(4);
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    try {
      // 1. Generate PDF
      const pdfBlob = generateMedicalFormPDF({
        ...formData,
        service_name: selectedService.name,
        appointment_date: format(selectedDate, "yyyy-MM-dd"),
        appointment_time: selectedTime,
        department: selectedService.department,
      });

      // 2. Upload PDF to storage
      const fileName = `medical-forms/${formData.phone.replace(/\D/g, "")}_${format(selectedDate, "yyyyMMdd")}_${Date.now()}.pdf`;
      
      const { error: uploadError } = await supabase.storage
        .from("sandmedic-storage")
        .upload(fileName, pdfBlob, {
          contentType: "application/pdf",
          upsert: false,
        });

      let fileUrl: string | null = null;
      if (!uploadError) {
        const { data: urlData } = supabase.storage
          .from("sandmedic-storage")
          .getPublicUrl(fileName);
        fileUrl = urlData.publicUrl;
      }

      // 3. Register patient via edge function
      const patientPayload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        email: formData.email || null,
        id_number: formData.id_number || null,
        date_of_birth: formData.date_of_birth || null,
        gender: formData.gender || null,
        address: formData.address || null,
        medical_aid_name: formData.medical_aid_name || null,
        medical_aid_number: formData.medical_aid_number || null,
        emergency_contact_name: formData.emergency_contact_name || null,
        emergency_contact_phone: formData.emergency_contact_phone || null,
        emergency_contact_relationship: formData.emergency_contact_relationship || null,
        allergies: formData.allergies ? formData.allergies.split(",").map((a) => a.trim()) : null,
        chronic_conditions: formData.chronic_conditions ? formData.chronic_conditions.split(",").map((c) => c.trim()) : null,
        notes: formData.notes || null,
      };

      const documentPayload = fileUrl ? {
        file_name: `Medical Form - ${formData.first_name} ${formData.last_name} - ${format(selectedDate, "dd MMM yyyy")}`,
        file_type: "application/pdf",
        file_url: fileUrl,
      } : undefined;

      const { data: result, error } = await supabase.functions.invoke("register-patient", {
        body: { patient: patientPayload, document: documentPayload },
      });

      if (error) throw error;
      if (result?.error) throw new Error(result.error);

      setIsSubmitted(true);
      toast({
        title: "Booking Submitted!",
        description: "We will contact you to confirm your appointment.",
      });
    } catch (err: any) {
      toast({
        title: "Booking Failed",
        description: err.message || "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR" }).format(price);
  };

  const isDateDisabled = (date: Date) => {
    const today = startOfDay(new Date());
    return isBefore(date, today) || isWeekend(date);
  };

  const getDepartmentName = (dept: DepartmentType) => {
    return departments.find(d => d.id === dept)?.name || dept;
  };

  const getDepartmentColor = (dept: DepartmentType) => {
    return departments.find(d => d.id === dept)?.color || "bg-muted";
  };

  // Group services by department
  const groupedServices = services?.reduce((acc, service) => {
    if (!acc[service.department]) {
      acc[service.department] = [];
    }
    acc[service.department].push(service);
    return acc;
  }, {} as Record<DepartmentType, Service[]>);

  if (isSubmitted && selectedService && selectedDate && selectedTime) {
    return (
      <Layout>
        <section className="py-16 md:py-24 bg-secondary">
          <div className="medical-container">
            <Card className="max-w-2xl mx-auto text-center">
              <CardContent className="py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                <h2 className="font-serif text-2xl text-foreground mb-4">
                  Booking Request Received!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Thank you for booking with SandMedic Healthcare. We will contact you shortly to confirm your appointment.
                </p>
                <div className="bg-muted p-4 rounded-lg mb-6 text-left space-y-2">
                  <p><strong>Service:</strong> {selectedService.name}</p>
                  <p><strong>Department:</strong> {getDepartmentName(selectedService.department)}</p>
                  <p><strong>Date:</strong> {format(selectedDate, "EEEE, MMMM d, yyyy")}</p>
                  <p><strong>Time:</strong> {selectedTime}</p>
                  <p><strong>Patient:</strong> {formData.first_name} {formData.last_name}</p>
                </div>
                <Button onClick={() => window.location.href = "/"}>
                  Return to Home
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-16">
        <div className="medical-container text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Book Your Appointment
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select your service, choose a date and time, then complete your medical form.
          </p>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mt-8 flex-wrap">
            {[
              { num: 1, label: "Service" },
              { num: 2, label: "Date & Time" },
              { num: 3, label: "Medical Form" },
              { num: 4, label: "Confirm" },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center gap-1 sm:gap-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                    step >= s.num ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  {step > s.num ? <CheckCircle className="h-4 w-4" /> : s.num}
                </div>
                <span className={cn("text-xs sm:text-sm", step >= s.num ? "text-foreground" : "text-muted-foreground")}>
                  {s.label}
                </span>
                {idx < 3 && <ArrowRight className="h-4 w-4 text-muted-foreground hidden sm:inline" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="medical-container">
          {step > 1 && (
            <Button variant="ghost" onClick={handleBack} className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          )}

          {/* Step 1: Service Selection (Department + Service combined) */}
          {step === 1 && (
            <div className="space-y-8">
              <h2 className="font-serif text-2xl text-foreground text-center">
                Select a Service
              </h2>
              {servicesLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : groupedServices && Object.keys(groupedServices).length > 0 ? (
                <div className="space-y-8">
                  {departments.map((dept) => {
                    const deptServices = groupedServices[dept.id];
                    if (!deptServices || deptServices.length === 0) return null;
                    return (
                      <div key={dept.id}>
                        <h3 className="font-serif text-xl mb-4 flex items-center gap-2">
                          <Badge className={dept.color}>{dept.name}</Badge>
                        </h3>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {deptServices.map((service) => (
                            <Card
                              key={service.id}
                              className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/50"
                              onClick={() => handleServiceSelect(service)}
                            >
                              <CardHeader className="pb-2">
                                <CardTitle className="text-lg">{service.name}</CardTitle>
                                {service.description && (
                                  <CardDescription className="text-sm">{service.description}</CardDescription>
                                )}
                              </CardHeader>
                              <CardContent>
                                <div className="flex items-center gap-4 text-sm">
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    {service.duration_minutes || 30} min
                                  </div>
                                  <div className="flex items-center gap-1 font-medium">
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                    {formatPrice(service.price)}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-12">
                  No services available. Please check back later.
                </p>
              )}
            </div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 2 && selectedService && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Badge className={getDepartmentColor(selectedService.department)}>
                  {getDepartmentName(selectedService.department)}
                </Badge>
                <h2 className="font-serif text-2xl text-foreground mt-2">{selectedService.name}</h2>
                <p className="text-muted-foreground">{formatPrice(selectedService.price)} • {selectedService.duration_minutes || 30} min</p>
              </div>

              <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5" />
                      Select Date
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={handleDateSelect}
                      disabled={isDateDisabled}
                      className="rounded-md border pointer-events-auto"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {selectedDate
                        ? `Available Times for ${format(selectedDate, "EEEE, MMMM d")}`
                        : "Select a date first"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedDate ? (
                      <>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mb-6">
                          {timeSlots.map((time) => {
                            const isBooked = bookedSet.has(time);
                            return (
                              <Button
                                key={time}
                                variant={selectedTime === time ? "default" : "outline"}
                                disabled={isBooked}
                                onClick={() => handleTimeSelect(time)}
                                className={cn(isBooked && "opacity-50 cursor-not-allowed line-through")}
                              >
                                {time}
                              </Button>
                            );
                          })}
                        </div>
                        {selectedTime && (
                          <Button onClick={handleProceedToForm} className="w-full">
                            Continue to Medical Form
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        )}
                      </>
                    ) : (
                      <p className="text-muted-foreground text-center py-8">
                        Please select a date from the calendar
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Step 3: Medical Form */}
          {step === 3 && selectedService && selectedDate && selectedTime && (
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Appointment Summary */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="py-4">
                  <div className="flex flex-wrap gap-4 items-center justify-center text-sm">
                    <Badge className={getDepartmentColor(selectedService.department)}>
                      {getDepartmentName(selectedService.department)}
                    </Badge>
                    <span className="font-medium">{selectedService.name}</span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="h-4 w-4" />
                      {format(selectedDate, "MMM d, yyyy")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {selectedTime}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Patient Information</CardTitle>
                  <CardDescription>Please fill in your details. Fields marked with * are required.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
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
                      />
                    </div>
                  </div>

                  {/* Consent */}
                  <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                    <Checkbox
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, consent: checked as boolean }))}
                    />
                    <label htmlFor="consent" className="text-sm text-muted-foreground">
                      I consent to the collection and processing of my personal and medical information for the purpose of receiving healthcare services at SandMedic Healthcare.
                    </label>
                  </div>

                  <Button onClick={handleReviewBooking} className="w-full">
                    Review Booking
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && selectedService && selectedDate && selectedTime && (
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="font-serif text-2xl">Confirm Your Booking</CardTitle>
                  <CardDescription>Please review your details before submitting</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Appointment Details */}
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3">
                    <h3 className="font-semibold text-lg">Appointment Details</h3>
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Department:</span>
                        <Badge className={getDepartmentColor(selectedService.department)}>
                          {getDepartmentName(selectedService.department)}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Service:</span>
                        <span className="font-medium">{selectedService.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span className="font-medium">{format(selectedDate, "EEEE, MMMM d, yyyy")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time:</span>
                        <span className="font-medium">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-medium">{formatPrice(selectedService.price)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Patient Details */}
                  <div className="border rounded-lg p-4 space-y-3">
                    <h3 className="font-semibold text-lg">Patient Information</h3>
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name:</span>
                        <span>{formData.first_name} {formData.last_name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Phone:</span>
                        <span>{formData.phone}</span>
                      </div>
                      {formData.email && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Email:</span>
                          <span>{formData.email}</span>
                        </div>
                      )}
                      {formData.medical_aid_name && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Medical Aid:</span>
                          <span>{formData.medical_aid_name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={handleBack} className="flex-1">
                      Edit Details
                    </Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting} className="flex-1">
                      {isSubmitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                      Confirm Booking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
