import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format, isWeekend, isBefore, startOfDay } from "date-fns";
import { ArrowRight, ArrowLeft, Clock, CheckCircle, Loader2, Calendar as CalendarIcon } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { generateMedicalFormPDF } from "@/lib/pdfGenerator";
import { BookingMedicalForm, initialMedicalFormData, type MedicalFormData, type FamilyMember } from "@/components/booking/BookingMedicalForm";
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

  const [formData, setFormData] = useState<MedicalFormData>(initialMedicalFormData);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    { name: "", dateOfBirth: "", allergies: "", other: "" }
  ]);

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

  const validateForm = (): boolean => {
    // Mark all fields as touched
    const touchedData = { ...formData };
    (Object.keys(touchedData) as Array<keyof MedicalFormData>).forEach(key => {
      if (key !== 'consent' && typeof touchedData[key] === 'object') {
        (touchedData[key] as any) = { ...(touchedData[key] as any), touched: true };
      }
    });
    setFormData(touchedData);

    // Check required fields
    const requiredFields = (Object.entries(touchedData) as Array<[keyof MedicalFormData, any]>)
      .filter(([key, field]) => key !== 'consent' && field.required && !field.value?.trim());

    if (requiredFields.length > 0) {
      toast({
        title: "Please fill in all required fields",
        description: "Required fields are highlighted in red.",
        variant: "destructive",
      });
      return false;
    }

    if (!formData.consent) {
      toast({
        title: "Consent required",
        description: "Please agree to the terms and conditions",
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const handleReviewBooking = () => {
    if (validateForm()) {
      setStep(4);
    }
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    try {
      // Filter out empty family members
      const validFamilyMembers = familyMembers.filter(m => m.name.trim());

      // 1. Generate PDF with all form data
      const pdfData = {
        first_name: formData.firstNames.value,
        last_name: formData.surname.value,
        phone: formData.cell.value,
        email: formData.email.value,
        id_number: formData.idNumber.value,
        date_of_birth: formData.dateOfBirth.value,
        gender: formData.title.value === "Mr" ? "Male" : ["Mrs", "Miss", "Ms"].includes(formData.title.value) ? "Female" : "",
        address: formData.respHomeAddress.value,
        medical_aid_name: formData.medicalAidName.value,
        medical_aid_number: formData.medicalAidNumber.value,
        emergency_contact_name: formData.nearestName.value,
        emergency_contact_phone: formData.nearestCell.value,
        emergency_contact_relationship: formData.nearestRelationship.value,
        allergies: validFamilyMembers.map(m => m.allergies).filter(Boolean).join(", "),
        chronic_conditions: "",
        notes: formData.referredByName.value ? `Referred by: ${formData.referredByName.value}` : "",
        service_name: selectedService.name,
        appointment_date: format(selectedDate, "yyyy-MM-dd"),
        appointment_time: selectedTime,
        department: selectedService.department,
        // Extended fields for PDF
        title: formData.title.value,
        occupation: formData.occupation.value,
        home_language: formData.homeLanguage.value,
        marital_status: formData.maritalStatus.value,
        tel_home: formData.telHome.value,
        tel_business: formData.telBusiness.value,
        resp_surname: formData.respSurname.value,
        resp_first_names: formData.respFirstNames.value,
        resp_title: formData.respTitle.value,
        resp_id_number: formData.respIdNumber.value,
        resp_home_address: formData.respHomeAddress.value,
        resp_home_code: formData.respHomeCode.value,
        resp_postal_address: formData.respPostalAddress.value,
        resp_postal_code: formData.respPostalCode.value,
        resp_employer: formData.respEmployer.value,
        resp_work_address: formData.respWorkAddress.value,
        resp_work_code: formData.respWorkCode.value,
        resp_tel_home: formData.respTelHome.value,
        resp_tel_business: formData.respTelBusiness.value,
        resp_cell: formData.respCell.value,
        resp_email: formData.respEmail.value,
        member_name: formData.memberName.value,
        member_id_number: formData.memberIdNumber.value,
        medical_tel_home: formData.medicalTelHome.value,
        medical_tel_business: formData.medicalTelBusiness.value,
        medical_cell: formData.medicalCell.value,
        nearest_address: formData.nearestAddress.value,
        nearest_code: formData.nearestCode.value,
        nearest_tel_home: formData.nearestTelHome.value,
        nearest_tel_business: formData.nearestTelBusiness.value,
        referred_by_name: formData.referredByName.value,
        referred_by_tel: formData.referredByTel.value,
        family_members: validFamilyMembers,
      };

      const pdfBlob = generateMedicalFormPDF(pdfData);

      // 2. Upload PDF to storage
      const fileName = `medical-forms/${formData.cell.value.replace(/\D/g, "")}_${format(selectedDate, "yyyyMMdd")}_${Date.now()}.pdf`;
      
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
        first_name: formData.firstNames.value.trim(),
        last_name: formData.surname.value.trim(),
        phone: formData.cell.value.trim(),
        email: formData.email.value.trim() || null,
        id_number: formData.idNumber.value.trim() || null,
        date_of_birth: formData.dateOfBirth.value || null,
        gender: formData.title.value === "Mr" ? "Male" : ["Mrs", "Miss", "Ms"].includes(formData.title.value) ? "Female" : null,
        address: formData.respHomeAddress.value.trim() || null,
        title: formData.title.value || null,
        occupation: formData.occupation.value.trim() || null,
        home_language: formData.homeLanguage.value || null,
        marital_status: formData.maritalStatus.value || null,
        tel_home: formData.telHome.value.trim() || null,
        tel_business: formData.telBusiness.value.trim() || null,
        medical_aid_name: formData.medicalAidName.value.trim() || null,
        medical_aid_number: formData.medicalAidNumber.value.trim() || null,
        medical_aid_member_name: formData.memberName.value.trim() || null,
        medical_aid_member_id: formData.memberIdNumber.value.trim() || null,
        medical_aid_tel_home: formData.medicalTelHome.value.trim() || null,
        medical_aid_tel_business: formData.medicalTelBusiness.value.trim() || null,
        medical_aid_cell: formData.medicalCell.value.trim() || null,
        emergency_contact_name: formData.nearestName.value.trim() || null,
        emergency_contact_phone: formData.nearestCell.value.trim() || null,
        emergency_contact_relationship: formData.nearestRelationship.value.trim() || null,
        emergency_contact_address: formData.nearestAddress.value.trim() || null,
        emergency_contact_code: formData.nearestCode.value.trim() || null,
        emergency_contact_tel_home: formData.nearestTelHome.value.trim() || null,
        emergency_contact_tel_business: formData.nearestTelBusiness.value.trim() || null,
        account_holder_name: formData.respFirstNames.value.trim() && formData.respSurname.value.trim() 
          ? `${formData.respFirstNames.value.trim()} ${formData.respSurname.value.trim()}` 
          : null,
        account_holder_id: formData.respIdNumber.value.trim() || null,
        account_holder_phone: formData.respCell.value.trim() || null,
        account_holder_title: formData.respTitle.value || null,
        account_holder_home_address: formData.respHomeAddress.value.trim() || null,
        account_holder_home_code: formData.respHomeCode.value.trim() || null,
        account_holder_postal_address: formData.respPostalAddress.value.trim() || null,
        account_holder_postal_code: formData.respPostalCode.value.trim() || null,
        account_holder_employer: formData.respEmployer.value.trim() || null,
        account_holder_work_address: formData.respWorkAddress.value.trim() || null,
        account_holder_work_code: formData.respWorkCode.value.trim() || null,
        account_holder_tel_home: formData.respTelHome.value.trim() || null,
        account_holder_tel_business: formData.respTelBusiness.value.trim() || null,
        account_holder_email: formData.respEmail.value.trim() || null,
        referred_by_name: formData.referredByName.value.trim() || null,
        referred_by_tel: formData.referredByTel.value.trim() || null,
        family_members: validFamilyMembers.length > 0 ? validFamilyMembers : null,
        notes: null,
      };

      const documentPayload = fileUrl ? {
        file_name: `Medical Form - ${formData.firstNames.value} ${formData.surname.value} - ${format(selectedDate, "dd MMM yyyy")}`,
        file_type: "application/pdf",
        file_url: fileUrl,
      } : undefined;

      const appointmentPayload = {
        service_name: selectedService.name,
        department: selectedService.department,
        appointment_date: format(selectedDate, "yyyy-MM-dd"),
        appointment_time: selectedTime,
      };

      const { data: result, error } = await supabase.functions.invoke("register-patient", {
        body: { patient: patientPayload, document: documentPayload, appointment: appointmentPayload },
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
                  <p><strong>Patient:</strong> {formData.firstNames.value} {formData.surname.value}</p>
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

          {/* Step 1: Service Selection */}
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
                <p className="text-muted-foreground">{selectedService.duration_minutes || 30} min</p>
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
            <div className="max-w-4xl mx-auto space-y-6">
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

              <div className="text-center">
                <h2 className="font-serif text-2xl text-foreground">Medical File / Mediese Lêer</h2>
                <p className="text-sm text-muted-foreground mt-1">Please complete all sections of the medical form</p>
              </div>

              <BookingMedicalForm
                formData={formData}
                setFormData={setFormData}
                familyMembers={familyMembers}
                setFamilyMembers={setFamilyMembers}
              />

              <Button onClick={handleReviewBooking} className="w-full" size="lg">
                Review Booking
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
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
                        <span>{formData.title.value} {formData.firstNames.value} {formData.surname.value}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ID Number:</span>
                        <span>{formData.idNumber.value}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Phone:</span>
                        <span>{formData.cell.value}</span>
                      </div>
                      {formData.email.value && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Email:</span>
                          <span>{formData.email.value}</span>
                        </div>
                      )}
                      {formData.medicalAidName.value && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Medical Aid:</span>
                          <span>{formData.medicalAidName.value}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Emergency Contact:</span>
                        <span>{formData.nearestName.value} ({formData.nearestRelationship.value})</span>
                      </div>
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
