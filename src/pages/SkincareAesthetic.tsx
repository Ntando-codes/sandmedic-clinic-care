import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import skincareVideo from "@/assets/skincare-video.mp4";
import elderlyCare from "@/assets/elderly-care.jpeg";
import wheelchairCare from "@/assets/wheelchair-care.jpeg";

const skincareCategories = [
  {
    title: "Facial Combos (6 Treatments Over 6 Months)",
    services: [
      { name: "Microneedling + Retinol Peel", price: "R6,000" },
      { name: "Microneedling + Xpert Peel", price: "R5,500" },
      { name: "Xpert Peel + Retinol Peel", price: "R4,000" },
    ],
  },
  {
    title: "Cavitation Packages",
    services: [
      { name: "Cavitation (8 Sessions)", price: "R3,000" },
      { name: "Cavitation + Injection (10 Sessions)", price: "R5,000" },
    ],
  },
  {
    title: "Same Day Treatments",
    services: [
      { name: "Xpert Peel & Retinol Peel", price: "R1,200" },
      { name: "Microneedling & Retinol Peel", price: "R1,300" },
      { name: "Microneedling & Xpert Peel", price: "R1,200" },
    ],
  },
  {
    title: "Chemical Peels",
    services: [
      { name: "Hyaluronic Acid Peel", price: "R600" },
      { name: "Xpert Peel", price: "R650" },
      { name: "Retinol Peel", price: "R750" },
    ],
  },
  {
    title: "Facials & Treatments",
    services: [
      { name: "Deep Cleanse Facial (With Dermaplaning)", price: "R600" },
      { name: "Deep Cleanse Facial", price: "R450" },
      { name: "Microneedling", price: "R750" },
      { name: "RF Facial", price: "R800" },
      { name: "Cavitation Per Session", price: "R350" },
      { name: "Dermaplaning", price: "R400" },
      { name: "Microneedling for Hairline", price: "R300" },
    ],
  },
  {
    title: "Body Treatments",
    services: [
      { name: "Cellulite Treatment Per Session", price: "R350" },
      { name: "Massage", price: "R250" },
      { name: "Skin Tags Removal (From)", price: "R250" },
    ],
  },
];

export default function SkincareAestheticPage() {
  return (
    <Layout>
      {/* Hero with Video Background */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={skincareVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="hero-content">
          <h1 className="hero-title">
            Skincare & Aesthetic
          </h1>
          <p className="hero-subtitle">
            Professional treatments in a clean, safe environment.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24 bg-background">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                What We Offer
              </h2>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li>• Chemical peels for skin renewal</li>
                <li>• Microneedling for skin texture</li>
                <li>• Deep cleanse facials</li>
                <li>• Dermaplaning</li>
                <li>• Body treatments and massage</li>
                <li>• Cavitation for body contouring</li>
              </ul>
              <Link to="/book-appointment">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Book Treatment
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src={elderlyCare} 
                alt="Professional care" 
                className="rounded-lg shadow-md w-full h-48 object-cover"
              />
              <img 
                src={wheelchairCare} 
                alt="Caring for patients" 
                className="rounded-lg shadow-md w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments with Prices */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="medical-container">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8 text-center">
            Treatments & Prices
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {skincareCategories.map((category, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-5">
                    {category.title}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5">
                    <div className="space-y-3">
                      {category.services.map((service, serviceIndex) => (
                        <div
                          key={serviceIndex}
                          className="flex justify-between items-center py-2 border-b border-border last:border-0"
                        >
                          <span className="text-foreground">{service.name}</span>
                          <span className="font-semibold text-accent">{service.price}</span>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Safety Note */}
      <section className="py-12 bg-background border-t border-border">
        <div className="medical-container text-center">
          <h3 className="font-serif text-xl text-foreground mb-2">
            Safe & Clean Environment
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All treatments are performed in a hygienic setting by trained professionals. We use quality products and follow strict safety standards.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section 
        className="hero-section min-h-[40vh]"
        style={{
          backgroundImage: `url(${elderlyCare})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2 className="hero-title text-3xl md:text-4xl">
            Book a Treatment
          </h2>
          <p className="hero-subtitle">
            Speak to our team about the best treatment for you.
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