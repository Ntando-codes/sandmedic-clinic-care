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
  ChevronRight,
  ArrowRight 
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
  { service: "Skin Glow", price: "R500", description: "Radiant, healthy skin" },
  { service: "Skin Glow x4 (Monthly)", price: "R1,500", description: "Monthly glow package" },
  { service: "Skin Glow (Small)", price: "R250", description: "Quick glow boost" },
  { service: "Skin Lightening", price: "R600", description: "Even skin tone" },
  { service: "Skin Lightening x4 (Monthly)", price: "R1,800", description: "Monthly lightening" },
  { service: "Skin Lightening (Small)", price: "R300", description: "Quick lightening" },
  { service: "Anti-Aging", price: "R900", description: "Youthful vitality" },
  { service: "Anti-Inflammatory", price: "R800", description: "Reduce inflammation" },
  { service: "Weight Loss", price: "R550", description: "Metabolism boost" },
  { service: "Detox", price: "R600", description: "Full body cleanse" },
  { service: "Immune Booster", price: "R800", description: "Strengthen immunity" },
  { service: "Hangover Cure", price: "R700", description: "Quick recovery" },
  { service: "Energy Booster", price: "R600", description: "Instant energy" },
  { service: "JetFuel", price: "R600", description: "Peak performance" },
];

interface PriceRowProps {
  service: string;
  price: string;
  note?: string;
}

function PriceRow({ service, price, note }: PriceRowProps) {
  return (
    <div className="group flex items-center justify-between py-4 border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors px-2 -mx-2 rounded">
      <div>
        <span className="text-foreground font-medium">{service}</span>
        {note && <span className="block text-xs text-primary mt-1">{note}</span>}
      </div>
      <span className="text-accent font-bold text-lg">{price}</span>
    </div>
  );
}

export default function PriceListPage() {
  return (
    <Layout>
      {/* Hero - Dark gradient with bold typography */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-dark overflow-hidden">
        {/* Abstract gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-1/2 -right-1/4 w-[500px] h-[500px] bg-primary-light/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/4 right-1/3 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px]" />
        </div>
        
        <div className="relative medical-container py-24 md:py-32 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-8">
                Price<br />List
              </h1>
              <Link to="/book-appointment">
                <Button size="lg" className="bg-accent hover:bg-accent-dark text-white text-base px-8 h-14 rounded-lg shadow-xl shadow-accent/30 transition-all hover:shadow-accent/50 hover:scale-105">
                  BOOK APPOINTMENT
                </Button>
              </Link>
            </div>
            <div className="hidden lg:block">
              <p className="text-white/80 text-lg leading-relaxed max-w-md">
                Transparent pricing for all our medical services, treatments, and IV drip therapies. All prices are in South African Rand (ZAR) with no hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="bg-background border-b border-border sticky top-16 z-40">
        <div className="medical-container">
          <div className="flex gap-2 md:gap-4 py-4 overflow-x-auto scrollbar-hide">
            <a href="#general-consultation" className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors whitespace-nowrap text-sm font-medium">
              <Stethoscope className="h-4 w-4" />
              General Consultation
            </a>
            <a href="#skincare" className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors whitespace-nowrap text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              Skincare & Aesthetic
            </a>
            <a href="#iv-drips" className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors whitespace-nowrap text-sm font-medium">
              <Droplets className="h-4 w-4" />
              IV Drip Clinic
            </a>
          </div>
        </div>
      </section>

      {/* General Consultation */}
      <section id="general-consultation" className="py-20 md:py-28 bg-background scroll-mt-32">
        <div className="medical-container">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Stethoscope className="h-4 w-4" />
              Medical Services
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              General Consultation
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Professional medical consultations and treatments by qualified healthcare practitioners.
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
              <div className="p-6 md:p-8">
                {generalConsultation.slice(0, Math.ceil(generalConsultation.length / 2)).map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </div>
              <div className="p-6 md:p-8">
                {generalConsultation.slice(Math.ceil(generalConsultation.length / 2)).map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skincare & Aesthetic */}
      <section id="skincare" className="py-20 md:py-28 bg-secondary/50 scroll-mt-32">
        <div className="medical-container">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Beauty & Wellness
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Skincare & Aesthetic
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Advanced skincare treatments and aesthetic procedures for radiant, youthful skin.
            </p>
          </div>

          <Accordion type="multiple" className="space-y-3" defaultValue={["facial-combos", "chemical-peels"]}>
            <AccordionItem value="facial-combos" className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
              <AccordionTrigger className="px-6 py-5 text-lg font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Facial Combos (6 Treatments Over 6 Months)
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2">
                {skincareAesthetic.facialCombos.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cavitation-packages" className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
              <AccordionTrigger className="px-6 py-5 text-lg font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Cavitation Packages
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2">
                {skincareAesthetic.cavitationPackages.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="same-day" className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
              <AccordionTrigger className="px-6 py-5 text-lg font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Same Day Treatments
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2">
                {skincareAesthetic.sameDayTreatments.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="chemical-peels" className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
              <AccordionTrigger className="px-6 py-5 text-lg font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Chemical Peels
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2">
                {skincareAesthetic.chemicalPeels.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="facials" className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
              <AccordionTrigger className="px-6 py-5 text-lg font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Facials & Treatments
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2">
                {skincareAesthetic.facialsTreatments.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="body" className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
              <AccordionTrigger className="px-6 py-5 text-lg font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Body Treatments
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2">
                {skincareAesthetic.bodyTreatments.map((item) => (
                  <PriceRow key={item.service} {...item} />
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* IV Drip Clinic */}
      <section id="iv-drips" className="py-20 md:py-28 bg-background scroll-mt-32">
        <div className="medical-container">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              IV Therapy
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              IV Drip Clinic
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Premium IV therapy treatments administered by trained healthcare professionals for optimal wellness.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {ivDrips.map((drip) => (
              <div
                key={drip.service}
                className="group bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <Droplets className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground text-lg mb-1">{drip.service}</h3>
                <p className="text-sm text-muted-foreground mb-4">{drip.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">{drip.price}</span>
                  <Link to="/book-appointment">
                    <Button size="sm" variant="ghost" className="text-primary hover:bg-primary hover:text-white rounded-full px-4">
                      Book <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/iv-drip-clinic">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8">
                View Full IV Drip Menu
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA - Bold gradient */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary to-primary overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -bottom-1/2 -left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
          <div className="absolute -top-1/2 -right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px]" />
        </div>
        
        <div className="relative medical-container py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Ready to Book?
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-10">
              Our professional healthcare team is ready to assist you. Book your appointment today.
            </p>
            <Link to="/book-appointment">
              <Button size="lg" className="bg-accent hover:bg-accent-dark text-white text-lg px-10 h-16 rounded-lg shadow-xl shadow-accent/30 transition-all hover:shadow-accent/50 hover:scale-105">
                BOOK APPOINTMENT
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
