import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ivChild from "@/assets/iv-child.jpeg";

const ivDrips = [
  {
    name: "Skin Glow",
    description: "Vitamins to support healthy, glowing skin.",
    price: "R500",
  },
  {
    name: "Skin Glow x4",
    description: "4 monthly sessions for ongoing skin health.",
    price: "R1,500",
  },
  {
    name: "Skin Glow (Small)",
    description: "A lighter dose for first-time clients.",
    price: "R250",
  },
  {
    name: "Skin Lightening",
    description: "Helps even skin tone.",
    price: "R600",
  },
  {
    name: "Skin Lightening x4",
    description: "4 monthly sessions for best results.",
    price: "R1,800",
  },
  {
    name: "Skin Lightening (Small)",
    description: "Introductory dose.",
    price: "R300",
  },
  {
    name: "Anti-Aging",
    description: "Antioxidants to support cell renewal.",
    price: "R900",
  },
  {
    name: "Anti-Inflammatory",
    description: "Supports recovery and reduces inflammation.",
    price: "R800",
  },
  {
    name: "Weight Loss",
    description: "Supports metabolism alongside healthy lifestyle.",
    price: "R550",
  },
  {
    name: "Detox",
    description: "Helps flush out toxins from the body.",
    price: "R600",
  },
  {
    name: "Immune Booster",
    description: "Vitamins and minerals to strengthen immunity.",
    price: "R800",
  },
  {
    name: "Hangover Cure",
    description: "Rehydration and nutrient replenishment.",
    price: "R700",
  },
  {
    name: "Energy Booster",
    description: "B-vitamins and nutrients for energy.",
    price: "R600",
  },
  {
    name: "JetFuel",
    description: "Performance blend for energy and focus.",
    price: "R600",
  },
];

export default function IVDripClinicPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary py-12 md:py-16">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
                IV Drip Clinic
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Vitamin drips given by trained healthcare staff in a clean, safe environment. Each session takes about 30-45 minutes.
              </p>
            </div>
            <div className="hidden md:block">
              <img 
                src={ivChild} 
                alt="IV drip treatment" 
                className="rounded-lg shadow-lg w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16 bg-background">
        <div className="medical-container">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              How It Works
            </h2>
            <ol className="space-y-4 text-muted-foreground">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">1</span>
                <span>Book your appointment and choose a drip.</span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">2</span>
                <span>We do a quick health check before your drip.</span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">3</span>
                <span>Relax while the drip is administered.</span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">4</span>
                <span>You're done! Most people feel the benefits within hours.</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Drip Cards */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="medical-container">
          <h2 className="text-2xl font-semibold text-foreground mb-8">
            Our IV Drips
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ivDrips.map((drip, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {drip.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {drip.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-accent">{drip.price}</span>
                  <Link to="/book-appointment">
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Book
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Note */}
      <section className="py-10 bg-background border-t border-border">
        <div className="medical-container">
          <div className="max-w-2xl">
            <h3 className="text-lg font-medium text-foreground mb-2">
              Your Safety Comes First
            </h3>
            <p className="text-muted-foreground">
              All IV drips are given by qualified healthcare staff. We use sterile equipment and follow strict hygiene standards. Before your first drip, we do a brief health check.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-2xl font-semibold text-primary-foreground mb-4">
            Ready to Try an IV Drip?
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Book your session today.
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
