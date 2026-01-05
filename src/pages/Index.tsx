import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Phone, Clock, MapPin } from "lucide-react";

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section - Calm and Clear */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="medical-container">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6">
              Quality Medical Care You Can Trust
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Professional consultations, IV drips, and skincare treatments in a safe environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book-appointment">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14 w-full sm:w-auto">
                  Book Appointment
                </Button>
              </Link>
              <Link to="/price-list">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 h-14 w-full sm:w-auto">
                  View Prices
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards - Simple and Readable */}
      <section className="py-16 md:py-20 bg-background">
        <div className="medical-container">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-10 text-center">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* General Consultation */}
            <Link
              to="/general-consultation"
              className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <div className="w-4 h-4 rounded-full bg-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                General Consultation
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Doctor and nurse consultations, testing, and basic treatment.
              </p>
            </Link>

            {/* Skincare & Aesthetic */}
            <Link
              to="/skincare-aesthetic"
              className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <div className="w-4 h-4 rounded-full bg-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Skincare & Aesthetic
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Facials, peels, microneedling, and body treatments.
              </p>
            </Link>

            {/* IV Drip Clinic */}
            <Link
              to="/iv-drip-clinic"
              className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <div className="w-4 h-4 rounded-full bg-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                IV Drip Clinic
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Vitamin drips for energy, immunity, recovery, and wellness.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Info Bar */}
      <section className="py-10 bg-secondary border-t border-border">
        <div className="medical-container">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Call Us</p>
                <a href="tel:0678184734" className="text-muted-foreground hover:text-primary">
                  067 818 4734
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Opening Hours</p>
                <p className="text-muted-foreground">Mon - Sat: 8am - 6pm</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Walk-ins Welcome</p>
                <p className="text-muted-foreground">Appointments preferred</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="py-16 bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary-foreground mb-4">
            Ready to Book?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Our team is here to help. Book your appointment today.
          </p>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
