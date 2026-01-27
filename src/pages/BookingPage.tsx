import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format, addDays, isSameDay, isWeekend, isBefore, startOfDay } from "date-fns";
import { ArrowRight, ArrowLeft, Clock, DollarSign, CheckCircle, Loader2 } from "lucide-react";
import { BookingConfirmation } from "@/components/booking/BookingConfirmation";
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
  {
    id: "general" as DepartmentType,
    name: "General Consultation",
    description: "Primary healthcare, check-ups, and medical consultations",
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
  {
    id: "skincare" as DepartmentType,
    name: "Skincare & Aesthetic",
    description: "Professional skincare treatments and aesthetic services",
    color: "bg-pink-100 text-pink-800 border-pink-200",
  },
  {
    id: "iv_drip" as DepartmentType,
    name: "IV Drip Clinic",
    description: "Vitamin infusions and IV therapy treatments",
    color: "bg-green-100 text-green-800 border-green-200",
  },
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
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentType | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Fetch services for selected department
  const { data: services, isLoading: servicesLoading } = useQuery({
    queryKey: ["public-services", selectedDepartment],
    queryFn: async () => {
      if (!selectedDepartment) return [];
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("department", selectedDepartment)
        .eq("is_active", true)
        .order("name");
      if (error) throw error;
      return data as Service[];
    },
    enabled: !!selectedDepartment,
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

  const handleDepartmentSelect = (deptId: DepartmentType) => {
    setSelectedDepartment(deptId);
    setSelectedService(null);
    setSelectedDate(undefined);
    setSelectedTime(null);
    setStep(2);
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep(3);
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep(4);
  };

  const handleBack = () => {
    if (step === 2) {
      setSelectedDepartment(null);
      setStep(1);
    } else if (step === 3) {
      setSelectedService(null);
      setStep(2);
    } else if (step === 4) {
      setSelectedTime(null);
      setStep(3);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    }).format(price);
  };

  const isDateDisabled = (date: Date) => {
    const today = startOfDay(new Date());
    return isBefore(date, today) || isWeekend(date);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-16">
        <div className="medical-container text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Book Your Appointment
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select your service and choose a convenient time slot. We'll confirm your appointment shortly.
          </p>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                    step >= s
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step > s ? <CheckCircle className="h-4 w-4" /> : s}
                </div>
                <span
                  className={cn(
                    "text-sm hidden sm:inline",
                    step >= s ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {s === 1 && "Department"}
                  {s === 2 && "Service"}
                  {s === 3 && "Date & Time"}
                  {s === 4 && "Confirm"}
                </span>
                {s < 4 && <ArrowRight className="h-4 w-4 text-muted-foreground hidden sm:inline" />}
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

          {/* Step 1: Department Selection */}
          {step === 1 && (
            <div className="grid gap-6 md:grid-cols-3">
              {departments.map((dept) => (
                <Card
                  key={dept.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/50"
                  onClick={() => handleDepartmentSelect(dept.id)}
                >
                  <CardHeader>
                    <Badge className={dept.color}>{dept.name}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{dept.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Step 2: Service Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-foreground">
                Select a Service
              </h2>
              {servicesLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : services && services.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {services.map((service) => (
                    <Card
                      key={service.id}
                      className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/50"
                      onClick={() => handleServiceSelect(service)}
                    >
                      <CardHeader>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        {service.description && (
                          <CardDescription>{service.description}</CardDescription>
                        )}
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {service.duration_minutes} min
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
              ) : (
                <p className="text-center text-muted-foreground py-12">
                  No services available for this department
                </p>
              )}
            </div>
          )}

          {/* Step 3: Date & Time Selection */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-foreground">
                Choose Date & Time
              </h2>
              <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
                {/* Calendar */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Select Date</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={handleDateSelect}
                      disabled={isDateDisabled}
                      className="rounded-md border"
                    />
                  </CardContent>
                </Card>

                {/* Time Slots */}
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
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                        {timeSlots.map((time) => {
                          const isBooked = bookedSet.has(time);
                          return (
                            <Button
                              key={time}
                              variant={selectedTime === time ? "default" : "outline"}
                              disabled={isBooked}
                              onClick={() => handleTimeSelect(time)}
                              className={cn(
                                isBooked && "opacity-50 cursor-not-allowed line-through"
                              )}
                            >
                              {time}
                            </Button>
                          );
                        })}
                      </div>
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

          {/* Step 4: Confirmation & Medical Form */}
          {step === 4 && selectedService && selectedDate && selectedTime && selectedDepartment && (
            <BookingConfirmation
              department={selectedDepartment}
              service={selectedService}
              date={selectedDate}
              time={selectedTime}
            />
          )}
        </div>
      </section>
    </Layout>
  );
}
