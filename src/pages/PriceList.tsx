import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Stethoscope, 
  Sparkles, 
  Droplets, 
  ChevronRight 
} from "lucide-react";

const generalConsultation = [
  { service: "Adult Consultation & Medication", price: "R350" },
  { service: "Child Consultation & Medication", price: "R300" },
  { service: "Review / Follow-up", price: "R150" },
  { service: "Antenatal First Visit", price: "R700" },
  { service: "Antenatal Follow-up", price: "R500" },
  { service: "Sonar Scan / Ultrasound", price: "R300" },
  { service: "Pap Smear", price: "R400" },
  { service: "Circumcision", price: "R900" },
  { service: "STI Treatment", price: "R350" },
  { service: "HIV Test & Counselling", price: "R100" },
  { service: "IUD or Implant Removal", price: "R400" },
  { service: "Family Planning Injection", price: "R100" },
  { service: "Pregnancy Test", price: "R50" },
  { service: "Vitamin B (Bco) Injection", price: "R50" },
  { service: "B12 Injection", price: "R50" },
  { service: "Wound Care (Sutures From)", price: "R200" },
  { service: "Wound Care Review", price: "R150" },
  { service: "Blood Pressure Check", price: "R50" },
  { service: "Glucose Test", price: "R50" },
  { service: "Cholesterol Test", price: "R50" },
  { service: "Immunization (From)", price: "R200" },
  { service: "Body Boosting Drip", price: "R450" },
  { service: "PDP Assessment", price: "R250" },
];

const skincareAesthetic = {
  facialCombos: [
    { service: "Microneedling + Retinol Peel", price: "R6,000", note: "6 Treatments Over 6 Months" },
    { service: "Microneedling + Xpert Peel", price: "R5,500", note: "6 Treatments Over 6 Months" },
    { service: "Xpert Peel + Retinol Peel", price: "R4,000", note: "6 Treatments Over 6 Months" },
  ],
  cavitationPackages: [
    { service: "Cavitation (8 Sessions)", price: "R3,000" },
    { service: "Cavitation + Injection (10 Sessions)", price: "R5,000" },
  ],
  sameDayTreatments: [
    { service: "Xpert Peel & Retinol Peel", price: "R1,200" },
    { service: "Microneedling & Retinol Peel", price: "R1,300" },
    { service: "Microneedling & Xpert Peel", price: "R1,200" },
  ],
  chemicalPeels: [
    { service: "Hyaluronic Acid Peel", price: "R600" },
    { service: "Xpert Peel", price: "R650" },
    { service: "Retinol Peel", price: "R750" },
  ],
  facialsTreatments: [
    { service: "Deep Cleanse Facial (With Dermaplaning)", price: "R600" },
    { service: "Deep Cleanse Facial", price: "R450" },
    { service: "Microneedling", price: "R750" },
    { service: "RF Facial", price: "R800" },
    { service: "Cavitation Per Session", price: "R350" },
    { service: "Dermaplaning", price: "R400" },
    { service: "Microneedling for Hairline", price: "R300" },
  ],
  bodyTreatments: [
    { service: "Cellulite Treatment Per Session", price: "R350" },
    { service: "Massage", price: "R250" },
    { service: "Skin Tags Removal (From)", price: "R250" },
  ],
};

const ivDrips = [
  { service: "Skin Glow", price: "R500" },
  { service: "Skin Glow x4 (Monthly)", price: "R1,500" },
  { service: "Skin Glow (Small)", price: "R250" },
  { service: "Skin Lightening", price: "R600" },
  { service: "Skin Lightening x4 (Monthly)", price: "R1,800" },
  { service: "Skin Lightening (Small)", price: "R300" },
  { service: "Anti-Aging", price: "R900" },
  { service: "Anti-Inflammatory", price: "R800" },
  { service: "Weight Loss", price: "R550" },
  { service: "Detox", price: "R600" },
  { service: "Immune Booster", price: "R800" },
  { service: "Hangover Cure", price: "R700" },
  { service: "Energy Booster", price: "R600" },
  { service: "JetFuel", price: "R600" },
];

interface PriceRowProps {
  service: string;
  price: string;
  note?: string;
}

function PriceRow({ service, price, note }: PriceRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <div>
        <span className="text-foreground">{service}</span>
        {note && <span className="block text-xs text-primary mt-0.5">{note}</span>}
      </div>
      <span className="text-accent font-semibold text-lg">{price}</span>
    </div>
  );
}

export default function PriceListPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary-light py-16 md:py-24">
        <div className="medical-container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Price List
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Transparent pricing for all our medical services, treatments, and therapies. All prices are in South African Rand (ZAR).
            </p>
          </div>
        </div>
      </section>

      {/* General Consultation */}
      <section id="general-consultation" className="section-padding bg-background scroll-mt-24">
        <div className="medical-container">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center">
              <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              General Consultation
            </h2>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-x-12">
              <div>
                {generalConsultation.slice(0, Math.ceil(generalConsultation.length / 2)).map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </div>
              <div>
                {generalConsultation.slice(Math.ceil(generalConsultation.length / 2)).map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skincare & Aesthetic */}
      <section id="skincare" className="section-padding bg-secondary scroll-mt-24">
        <div className="medical-container">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Skincare & Aesthetic Treatments
            </h2>
          </div>

          <Accordion type="multiple" className="space-y-4" defaultValue={["facial-combos", "chemical-peels"]}>
            <AccordionItem value="facial-combos" className="bg-card rounded-xl border border-border overflow-hidden">
              <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                Facial Combos (6 Treatments Over 6 Months)
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {skincareAesthetic.facialCombos.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cavitation-packages" className="bg-card rounded-xl border border-border overflow-hidden">
              <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                Cavitation Packages
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {skincareAesthetic.cavitationPackages.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="same-day" className="bg-card rounded-xl border border-border overflow-hidden">
              <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                Same Day Treatments
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {skincareAesthetic.sameDayTreatments.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="chemical-peels" className="bg-card rounded-xl border border-border overflow-hidden">
              <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                Chemical Peels
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {skincareAesthetic.chemicalPeels.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="facials" className="bg-card rounded-xl border border-border overflow-hidden">
              <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                Facials & Treatments
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {skincareAesthetic.facialsTreatments.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="body" className="bg-card rounded-xl border border-border overflow-hidden">
              <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                Body Treatments
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {skincareAesthetic.bodyTreatments.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* IV Drip Clinic */}
      <section id="iv-drips" className="section-padding bg-background scroll-mt-24">
        <div className="medical-container">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center">
              <Droplets className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              IV Drip Clinic
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {ivDrips.map((drip) => (
              <div
                key={drip.service}
                className="bg-card rounded-xl border border-border p-5 hover:border-primary transition-colors duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <Droplets className="h-5 w-5 text-primary mb-2" />
                    <h3 className="font-medium text-foreground">{drip.service}</h3>
                  </div>
                  <span className="text-xl font-bold text-accent whitespace-nowrap">{drip.price}</span>
                </div>
                <Link to="/book-appointment" className="block mt-4">
                  <Button size="sm" variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    Book Now
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/iv-drip-clinic">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                View Full IV Drip Menu
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Book Your Appointment?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Our professional healthcare team is ready to assist you. Book your appointment today.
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
