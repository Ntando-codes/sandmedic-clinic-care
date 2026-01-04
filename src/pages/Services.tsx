import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  Stethoscope, 
  Droplets, 
  Sparkles, 
  Baby,
  Syringe,
  HeartPulse,
  ChevronRight
} from "lucide-react";
import skincarelogo from "@/assets/skincare-logo.jpeg";
import aestheticslogo from "@/assets/aesthetics-logo.jpeg";

const serviceCategories = [
  {
    icon: Stethoscope,
    title: "General Medical Consultation",
    description: "Comprehensive healthcare services for patients of all ages. Our qualified medical professionals provide thorough consultations, accurate diagnoses, and effective treatment plans.",
    services: [
      "Adult & Child Consultations",
      "Follow-up & Review Appointments",
      "Antenatal Care",
      "Family Planning",
      "Wound Care & Sutures",
      "STI Treatment & HIV Counselling",
      "Immunizations",
    ],
    cta: "View Full Price List",
    href: "/price-list#general-consultation",
  },
  {
    icon: Droplets,
    title: "IV Drip Therapy",
    description: "Professional intravenous vitamin and hydration therapy administered by trained healthcare professionals in a sterile clinical environment.",
    services: [
      "Skin Glow & Lightening Drips",
      "Anti-Aging Treatments",
      "Weight Loss Support",
      "Detox & Immune Boosting",
      "Energy & Recovery Drips",
      "Hangover Recovery",
    ],
    cta: "Explore IV Drips",
    href: "/iv-drip-clinic",
  },
  {
    icon: Sparkles,
    title: "Skincare & Aesthetic Treatments",
    description: "Advanced skincare solutions and aesthetic treatments performed by certified professionals using medical-grade products and equipment.",
    services: [
      "Chemical Peels",
      "Microneedling",
      "RF Facial Treatments",
      "Deep Cleanse Facials",
      "Dermaplaning",
      "Body Contouring & Cavitation",
    ],
    cta: "View Skincare Prices",
    href: "/price-list#skincare",
    logo: skincarelogo,
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary-light py-16 md:py-24">
        <div className="medical-container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Medical Services
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              SandMedic offers a comprehensive range of healthcare services, from general medical consultations to specialized IV therapy and aesthetic treatments. All services are delivered by qualified professionals in a safe, sterile environment.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="medical-container">
          <div className="space-y-16">
            {serviceCategories.map((category, index) => (
              <div
                key={category.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 rounded-lg bg-primary-light flex items-center justify-center mb-6">
                    <category.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    {category.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {category.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {category.services.map((service) => (
                      <li key={service} className="flex items-center gap-3 text-foreground">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <Link to={category.href}>
                    <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                      {category.cta}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="bg-secondary rounded-2xl p-12 flex items-center justify-center min-h-[400px]">
                    {category.logo ? (
                      <img src={category.logo} alt={category.title} className="max-w-full h-auto max-h-64" />
                    ) : (
                      <category.icon className="h-48 w-48 text-primary/20" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Book your appointment today and experience professional healthcare you can trust.
          </p>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-accent hover:bg-accent-dark text-accent-foreground text-lg px-8 h-14">
              Book Appointment
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
