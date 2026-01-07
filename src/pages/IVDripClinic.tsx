import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ivChild from "@/assets/iv-child.jpeg";
import communityCare from "@/assets/community-care.jpeg";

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
      <section 
        className="hero-section"
        style={{
          backgroundImage: `url(${ivChild})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            IV Drip Clinic
          </h1>
          <p className="hero-subtitle">
            Vitamin drips given by trained healthcare staff in a clean, safe environment.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-background">
        <div className="medical-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">
              How It Works
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-medium text-lg">1</div>
                <p className="text-muted-foreground">Book your appointment and choose a drip.</p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-medium text-lg">2</div>
                <p className="text-muted-foreground">We do a quick health check before your drip.</p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-medium text-lg">3</div>
                <p className="text-muted-foreground">Relax while the drip is administered.</p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-medium text-lg">4</div>
                <p className="text-muted-foreground">You're done! Most people feel benefits within hours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drip Cards */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="medical-container">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12 text-center">
            Our IV Drips
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ivDrips.map((drip, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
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
      <section className="py-12 bg-background border-t border-border">
        <div className="medical-container text-center">
          <h3 className="font-serif text-xl text-foreground mb-2">
            Your Safety Comes First
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All IV drips are given by qualified healthcare staff. We use sterile equipment and follow strict hygiene standards. Before your first drip, we do a brief health check.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section 
        className="hero-section min-h-[40vh]"
        style={{
          backgroundImage: `url(${communityCare})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2 className="hero-title text-3xl md:text-4xl">
            Ready to Try an IV Drip?
          </h2>
          <p className="hero-subtitle">
            Book your session today.
          </p>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-10 py-6 uppercase tracking-wider">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}