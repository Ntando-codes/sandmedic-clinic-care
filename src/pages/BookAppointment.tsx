import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import communityCare from "@/assets/community-care.jpeg";

const serviceCategories = [
  {
    label: "General Consultation",
    services: [
      "Adult Consultation",
      "Child Consultation",
      "Follow-up Visit",
      "Antenatal Care",
      "Family Planning",
      "STI Treatment",
      "HIV Test",
      "Wound Care",
      "Other",
    ],
  },
  {
    label: "IV Drip Therapy",
    services: [
      "Skin Glow",
      "Skin Lightening",
      "Anti-Aging",
      "Weight Loss",
      "Detox",
      "Immune Booster",
      "Hangover Cure",
      "Energy Booster",
      "JetFuel",
    ],
  },
  {
    label: "Skincare & Aesthetic",
    services: [
      "Chemical Peel",
      "Microneedling",
      "Deep Cleanse Facial",
      "RF Facial",
      "Dermaplaning",
      "Cavitation",
      "Massage",
      "Other",
    ],
  },
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00",
];

export default function BookAppointmentPage() {
  const [date, setDate] = useState<Date>();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    notes: "",
  });

  const availableServices = serviceCategories.find(
    (cat) => cat.label === selectedCategory
  )?.services || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !selectedService || !selectedTime || !formData.firstName || !formData.phone) {
      toast({
        title: "Please fill in all required fields",
        description: "We need your name, phone, date, time, and service to book.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Appointment Request Sent",
      description: `We'll call you to confirm your ${selectedService} appointment for ${format(date, "PPP")} at ${selectedTime}.`,
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section 
        className="hero-section"
        style={{
          backgroundImage: `url(${communityCare})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            Book an Appointment
          </h1>
          <p className="hero-subtitle">
            Fill in the form below. We will call you to confirm.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 md:py-24 bg-background">
        <div className="medical-container">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-10">
              
              {/* Service Selection */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-foreground">
                  1. Choose a Service
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Service Type *</Label>
                    <Select value={selectedCategory} onValueChange={(value) => {
                      setSelectedCategory(value);
                      setSelectedService("");
                    }}>
                      <SelectTrigger id="category" className="h-12">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceCategories.map((cat) => (
                          <SelectItem key={cat.label} value={cat.label}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service *</Label>
                    <Select 
                      value={selectedService} 
                      onValueChange={setSelectedService}
                      disabled={!selectedCategory}
                    >
                      <SelectTrigger id="service" className="h-12">
                        <SelectValue placeholder={selectedCategory ? "Select service" : "Select type first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {availableServices.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-foreground">
                  2. Pick a Date & Time
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full h-12 justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => date < new Date() || date.getDay() === 0}
                          initialFocus
                          className="p-3 pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time *</Label>
                    <Select value={selectedTime} onValueChange={setSelectedTime}>
                      <SelectTrigger id="time" className="h-12">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-foreground">
                  3. Your Details
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Your first name"
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Your last name"
                      className="h-12"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 067 818 4734"
                    className="h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Anything else we should know?"
                    rows={4}
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="text-center">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-12 h-14 uppercase tracking-wider"
                >
                  Submit Booking Request
                </Button>
                <p className="mt-4 text-sm text-muted-foreground">
                  We will call you within 24 hours to confirm.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-secondary border-t border-border">
        <div className="medical-container text-center">
          <h3 className="font-serif text-xl text-foreground mb-2">
            Your Information is Private
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We keep your details safe and confidential. All services are provided by trained healthcare staff.
          </p>
        </div>
      </section>
    </Layout>
  );
}