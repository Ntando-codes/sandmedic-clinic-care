import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Droplets, Shield, Sparkles, ChevronRight, CheckCircle } from "lucide-react";

const ivDrips = [
  {
    name: "Skin Glow",
    benefit: "Enhance your natural radiance with vitamins that promote healthy, glowing skin from within.",
    price: "R500",
    popular: true,
  },
  {
    name: "Skin Glow x4",
    benefit: "Monthly package for sustained skin health and radiance. Best value for regular clients.",
    price: "R1,500",
    note: "4 Monthly Sessions",
  },
  {
    name: "Skin Glow (Small)",
    benefit: "A lighter dose for maintenance or first-time clients wanting to try IV therapy.",
    price: "R250",
  },
  {
    name: "Skin Lightening",
    benefit: "Targeted formulation to help even skin tone and reduce hyperpigmentation.",
    price: "R600",
  },
  {
    name: "Skin Lightening x4",
    benefit: "Monthly package for progressive skin lightening results with consistent treatment.",
    price: "R1,800",
    note: "4 Monthly Sessions",
  },
  {
    name: "Skin Lightening (Small)",
    benefit: "Introductory dose for those new to skin lightening IV therapy.",
    price: "R300",
  },
  {
    name: "Anti-Aging",
    benefit: "Powerful antioxidants and vitamins to combat signs of aging and promote cellular renewal.",
    price: "R900",
    popular: true,
  },
  {
    name: "Anti-Inflammatory",
    benefit: "Reduce inflammation and support recovery from chronic conditions or intense physical activity.",
    price: "R800",
  },
  {
    name: "Weight Loss",
    benefit: "Metabolic support formulation to assist with weight management when combined with healthy lifestyle.",
    price: "R550",
  },
  {
    name: "Detox",
    benefit: "Cleanse and rejuvenate your body by flushing out toxins and supporting liver function.",
    price: "R600",
  },
  {
    name: "Immune Booster",
    benefit: "Strengthen your immune system with high-dose vitamins and minerals for better disease resistance.",
    price: "R800",
    popular: true,
  },
  {
    name: "Hangover Cure",
    benefit: "Rapid rehydration and nutrient replenishment to quickly recover from a night out.",
    price: "R700",
  },
  {
    name: "Energy Booster",
    benefit: "Combat fatigue and increase vitality with B-vitamins and essential nutrients.",
    price: "R600",
  },
  {
    name: "JetFuel",
    benefit: "Ultimate performance blend for athletes and busy professionals needing peak energy.",
    price: "R600",
  },
];

const benefits = [
  "Administered by qualified healthcare professionals",
  "Sterile clinical environment",
  "Medical-grade IV solutions",
  "Personalized treatment recommendations",
  "Comfortable treatment experience",
  "Fast and effective absorption",
];

export default function IVDripClinicPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary-light py-16 md:py-24">
        <div className="medical-container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-background rounded-full text-sm font-medium text-primary mb-6 shadow-sm">
              <Droplets className="h-4 w-4" />
              IV Drip Clinic
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Professional IV Drip Therapy
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Experience the benefits of intravenous vitamin and hydration therapy. Our IV drips are administered by trained healthcare professionals in a sterile, comfortable environment.
            </p>
            <Link to="/book-appointment">
              <Button size="lg" className="bg-accent hover:bg-accent-dark text-accent-foreground">
                Book Your Drip
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-background border-b border-border">
        <div className="medical-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 text-foreground">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IV Drip Cards */}
      <section className="section-padding bg-secondary">
        <div className="medical-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our IV Drip Menu
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our range of professionally formulated IV drips designed to address your specific health and wellness needs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ivDrips.map((drip) => (
              <div
                key={drip.name}
                className="bg-background rounded-xl border border-border p-6 hover:shadow-lg transition-shadow duration-300 relative"
              >
                {drip.popular && (
                  <div className="absolute -top-3 left-6 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mb-4">
                  <Droplets className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {drip.name}
                </h3>
                {drip.note && (
                  <p className="text-xs text-primary font-medium mb-2">{drip.note}</p>
                )}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {drip.benefit}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">{drip.price}</span>
                  <Link to="/book-appointment">
                    <Button size="sm" className="bg-primary hover:bg-primary-dark text-primary-foreground">
                      Book
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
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
                Your Safety is Our Priority
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                All IV drip treatments are administered by qualified healthcare professionals. Before your treatment, we conduct a brief health assessment to ensure the selected drip is appropriate for you. Strict hygiene protocols and medical-grade equipment are used for every session.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Feel Your Best?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Book your IV drip session today and experience the benefits of direct vitamin and nutrient delivery.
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
