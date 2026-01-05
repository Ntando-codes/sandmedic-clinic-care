import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const generalConsultation = [
  { name: "Adult Consultation & Medication", price: "R350" },
  { name: "Child Consultation & Medication", price: "R300" },
  { name: "Review / Follow-up", price: "R150" },
  { name: "Antenatal First Visit", price: "R700" },
  { name: "Antenatal Follow-up", price: "R500" },
  { name: "Sonar Scan / Ultrasound", price: "R300" },
  { name: "Pap Smear", price: "R400" },
  { name: "Circumcision", price: "R900" },
  { name: "STI Treatment", price: "R350" },
  { name: "HIV Test & Counselling", price: "R100" },
  { name: "IUD or Implant Removal", price: "R400" },
  { name: "Family Planning Injection", price: "R100" },
  { name: "Pregnancy Test", price: "R50" },
  { name: "Vitamin B (Bco) Injection", price: "R50" },
  { name: "B12 Injection", price: "R50" },
  { name: "Wound Care (Sutures From)", price: "R200" },
  { name: "Wound Care Review", price: "R150" },
  { name: "Blood Pressure Check", price: "R50" },
  { name: "Glucose Test", price: "R50" },
  { name: "Cholesterol Test", price: "R50" },
  { name: "Immunization (From)", price: "R200" },
  { name: "Body Boosting Drip", price: "R450" },
  { name: "PDP Assessment", price: "R250" },
];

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

const ivDrips = [
  { name: "Skin Glow", price: "R500" },
  { name: "Skin Glow x4 (Monthly)", price: "R1,500" },
  { name: "Skin Glow (Small)", price: "R250" },
  { name: "Skin Lightening", price: "R600" },
  { name: "Skin Lightening x4 (Monthly)", price: "R1,800" },
  { name: "Skin Lightening (Small)", price: "R300" },
  { name: "Anti-Aging", price: "R900" },
  { name: "Anti-Inflammatory", price: "R800" },
  { name: "Weight Loss", price: "R550" },
  { name: "Detox", price: "R600" },
  { name: "Immune Booster", price: "R800" },
  { name: "Hangover Cure", price: "R700" },
  { name: "Energy Booster", price: "R600" },
  { name: "JetFuel", price: "R600" },
];

export default function PriceListPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary py-12 md:py-16">
        <div className="medical-container">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Price List
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Clear pricing for all our services. No hidden fees.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-6 bg-background border-b border-border sticky top-20 z-40">
        <div className="medical-container">
          <div className="flex flex-wrap gap-4">
            <a href="#general" className="text-sm font-medium text-primary hover:underline">
              General Consultation
            </a>
            <a href="#skincare" className="text-sm font-medium text-primary hover:underline">
              Skincare & Aesthetic
            </a>
            <a href="#ivdrip" className="text-sm font-medium text-primary hover:underline">
              IV Drip Clinic
            </a>
          </div>
        </div>
      </section>

      {/* General Consultation */}
      <section id="general" className="py-12 md:py-16 bg-background scroll-mt-32">
        <div className="medical-container">
          <h2 className="text-2xl font-semibold text-foreground mb-8">
            General Consultation
          </h2>
          
          <div className="bg-card border border-border rounded-lg overflow-hidden max-w-3xl">
            <div className="divide-y divide-border">
              {generalConsultation.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center px-6 py-4"
                >
                  <span className="text-foreground">{service.name}</span>
                  <span className="font-semibold text-accent">{service.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skincare & Aesthetic */}
      <section id="skincare" className="py-12 md:py-16 bg-secondary scroll-mt-32">
        <div className="medical-container">
          <h2 className="text-2xl font-semibold text-foreground mb-8">
            Skincare & Aesthetic
          </h2>
          
          <div className="max-w-3xl">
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

      {/* IV Drip Clinic */}
      <section id="ivdrip" className="py-12 md:py-16 bg-background scroll-mt-32">
        <div className="medical-container">
          <h2 className="text-2xl font-semibold text-foreground mb-8">
            IV Drip Clinic
          </h2>
          
          <div className="bg-card border border-border rounded-lg overflow-hidden max-w-3xl">
            <div className="divide-y divide-border">
              {ivDrips.map((drip, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center px-6 py-4"
                >
                  <span className="text-foreground">{drip.name}</span>
                  <span className="font-semibold text-accent">{drip.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-2xl font-semibold text-primary-foreground mb-4">
            Ready to Book?
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Book your appointment today.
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
