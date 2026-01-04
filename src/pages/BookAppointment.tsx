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
import { Calendar as CalendarIcon, Shield, Clock, ChevronRight, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const serviceCategories = [
  {
    label: "General Consultation",
    services: [
      "Adult Consultation & Medication",
      "Child Consultation & Medication",
      "Review / Follow-up",
      "Antenatal Care",
      "Family Planning",
      "STI Treatment",
      "HIV Test & Counselling",
      "Wound Care",
      "Other Medical Consultation",
    ],
  },
  {
    label: "IV Drip Therapy",
    services: [
      "Skin Glow Drip",
      "Skin Lightening Drip",
      "Anti-Aging Drip",
      "Anti-Inflammatory Drip",
      "Weight Loss Drip",
      "Detox Drip",
      "Immune Booster Drip",
      "Hangover Cure Drip",
      "Energy Booster Drip",
      "JetFuel Drip",
    ],
  },
  {
    label: "Skincare & Aesthetics",
    services: [
      "Chemical Peel",
      "Microneedling",
      "RF Facial",
      "Deep Cleanse Facial",
      "Dermaplaning",
      "Cavitation",
      "Body Treatment",
    ],
  },
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

const reassurances = [
  "Administered by qualified healthcare professionals",
  "Strict safety and hygiene protocols",
  "Medical-grade equipment and sterile environment",
  "Personalized care and attention",
];

export default function BookAppointmentPage() {
  const [date, setDate] = useState<Date>();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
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
        title: "Please complete all required fields",
        description: "Make sure to select a date, time, service, and fill in your contact details.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Appointment Request Submitted",
      description: `We'll confirm your ${selectedService} appointment for ${format(date, "PPP")} at ${selectedTime}.`,
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary-light py-16 md:py-20">
        <div className="medical-container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Book Your Appointment
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Schedule your visit with SandMedic Healthcare. Complete the form below and our team will confirm your appointment.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {reassurances.map((item) => (
                <div key={item} className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding bg-background">
        <div className="medical-container">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Service Selection */}
              <div className="bg-card rounded-xl border border-border p-6 md:p-8">
                <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                  Select Your Service
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="category">Service Category *</Label>
                    <Select value={selectedCategory} onValueChange={(value) => {
                      setSelectedCategory(value);
                      setSelectedService("");
                    }}>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select category" />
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
                    <Label htmlFor="service">Specific Service *</Label>
                    <Select 
                      value={selectedService} 
                      onValueChange={setSelectedService}
                      disabled={!selectedCategory}
                    >
                      <SelectTrigger id="service">
                        <SelectValue placeholder={selectedCategory ? "Select service" : "Select category first"} />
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

              {/* Date & Time Selection */}
              <div className="bg-card rounded-xl border border-border p-6 md:p-8">
                <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                  Choose Date & Time
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Preferred Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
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
                    <Label htmlFor="time">Preferred Time *</Label>
                    <Select value={selectedTime} onValueChange={setSelectedTime}>
                      <SelectTrigger id="time">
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
              <div className="bg-card rounded-xl border border-border p-6 md:p-8">
                <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                  Your Contact Details
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Enter your last name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g., 067 818 4734"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any additional information or special requests..."
                    rows={4}
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex flex-col items-center gap-4">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="bg-accent hover:bg-accent-dark text-accent-foreground text-lg px-12 h-14"
                >
                  Submit Appointment Request
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-sm text-muted-foreground text-center">
                  We will contact you to confirm your appointment within 24 hours.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Safety Notice */}
      <section className="py-12 bg-primary-light">
        <div className="medical-container">
          <div className="flex items-start gap-4 max-w-3xl mx-auto">
            <Shield className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Your Safety & Privacy
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Your personal information is handled with strict confidentiality. All medical services are performed by qualified healthcare professionals following rigorous safety and hygiene protocols.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
