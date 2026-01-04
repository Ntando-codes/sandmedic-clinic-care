import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Heart, 
  Sparkles, 
  Stethoscope, 
  Droplets, 
  ChevronRight,
  CheckCircle,
  Clock,
  Users
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "General Consultation",
    description: "Comprehensive medical consultations for adults and children with professional diagnosis and treatment.",
    href: "/services",
  },
  {
    icon: Droplets,
    title: "IV Drip Therapy",
    description: "Vitamin infusions and hydration therapy administered by qualified healthcare professionals.",
    href: "/iv-drip-clinic",
  },
  {
    icon: Sparkles,
    title: "Skincare & Aesthetics",
    description: "Professional skincare treatments including chemical peels, microneedling, and facial rejuvenation.",
    href: "/services",
  },
];

const trustIndicators = [
  {
    icon: Shield,
    title: "Medical-Grade Care",
    description: "All treatments administered by trained, qualified healthcare professionals.",
  },
  {
    icon: Heart,
    title: "Strict Hygiene Protocols",
    description: "Sterile environment with rigorous infection control measures.",
  },
  {
    icon: Users,
    title: "Patient-First Approach",
    description: "Your health and comfort are our top priorities at every visit.",
  },
];

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary-light py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(210_100%_90%),_transparent_70%)]" />
        <div className="medical-container relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-background rounded-full text-sm font-medium text-primary mb-6 shadow-sm">
              <Shield className="h-4 w-4" />
              Trusted Healthcare Provider
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Professional IV Drip & Medical Care You Can{" "}
              <span className="text-primary">Trust</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Administered by trained healthcare professionals in a sterile environment. 
              Experience medical-grade care with a patient-first approach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book-appointment">
                <Button size="lg" className="bg-accent hover:bg-accent-dark text-accent-foreground text-lg px-8 h-14">
                  Book Appointment
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/price-list">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 h-14">
                  View Price List
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="medical-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Healthcare Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive medical care tailored to your needs, delivered with professionalism and compassion.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                to={service.href}
                className="group card-medical p-8 hover:border-primary transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-lg bg-primary-light flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <span className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all duration-300">
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-padding bg-secondary">
        <div className="medical-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose SandMedic?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We are committed to providing the highest standard of healthcare in a safe and welcoming environment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trustIndicators.map((indicator) => (
              <div
                key={indicator.title}
                className="text-center p-8"
              >
                <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-6">
                  <indicator.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {indicator.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {indicator.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Book Your Appointment?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Take the first step towards better health. Our team is ready to provide you with exceptional care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-appointment">
              <Button size="lg" className="bg-accent hover:bg-accent-dark text-accent-foreground text-lg px-8 h-14">
                Book Appointment
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 h-14">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-12 bg-background border-t border-border">
        <div className="medical-container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <Clock className="h-8 w-8 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-foreground">Opening Hours</p>
                <p className="text-sm text-muted-foreground">Mon - Sat: 8am - 6pm</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <CheckCircle className="h-8 w-8 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-foreground">Walk-ins Welcome</p>
                <p className="text-sm text-muted-foreground">Appointments preferred</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Shield className="h-8 w-8 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-foreground">Medical Aid Accepted</p>
                <p className="text-sm text-muted-foreground">Major providers welcome</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
