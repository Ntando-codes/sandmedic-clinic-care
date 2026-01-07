import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Phone, Clock, MapPin } from "lucide-react";
import communityCare from "@/assets/community-care.jpeg";
import doctorChild from "@/assets/doctor-child.jpeg";
import nursePatient from "@/assets/nurse-patient.jpeg";

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section - Full screen with background image */}
      <section 
        className="hero-section min-h-[80vh]"
        style={{
          backgroundImage: `url(${communityCare})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            Compassionate &<br />
            Quality Medical Care
          </h1>
          <p className="hero-subtitle">
            Professional consultations, IV drips, and skincare treatments in a safe, caring environment.
          </p>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-10 py-6 uppercase tracking-wider">
              Request Appointment
            </Button>
          </Link>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="medical-container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide a range of medical and wellness services for the whole family.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* General Consultation */}
            <Link to="/general-consultation" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                <img 
                  src={doctorChild} 
                  alt="General Consultation" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">General Consultation</h3>
              <p className="text-muted-foreground text-sm">
                Doctor and nurse consultations, testing, and basic treatment.
              </p>
            </Link>

            {/* Skincare & Aesthetic */}
            <Link to="/skincare-aesthetic" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                <img 
                  src={nursePatient} 
                  alt="Skincare & Aesthetic" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">Skincare & Aesthetic</h3>
              <p className="text-muted-foreground text-sm">
                Facials, peels, microneedling, and body treatments.
              </p>
            </Link>

            {/* IV Drip Clinic */}
            <Link to="/iv-drip-clinic" className="group">
              <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                <img 
                  src={communityCare} 
                  alt="IV Drip Clinic" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">IV Drip Clinic</h3>
              <p className="text-muted-foreground text-sm">
                Vitamin drips for energy, immunity, recovery, and wellness.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="medical-container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <Phone className="h-8 w-8" />
              <div>
                <p className="font-medium text-lg">Call Us</p>
                <a href="tel:0678184734" className="text-primary-foreground/80 hover:text-primary-foreground">
                  067 818 4734
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Clock className="h-8 w-8" />
              <div>
                <p className="font-medium text-lg">Opening Hours</p>
                <p className="text-primary-foreground/80">Mon - Sat: 8am - 6pm</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <MapPin className="h-8 w-8" />
              <div>
                <p className="font-medium text-lg">Walk-ins Welcome</p>
                <p className="text-primary-foreground/80">Appointments preferred</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                About SandMedic
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We are a community-focused healthcare clinic providing professional medical services in a safe and caring environment.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our team of trained healthcare professionals is dedicated to providing quality care for you and your family.
              </p>
              <Link to="/about">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img 
                src={nursePatient} 
                alt="Our caring team" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}