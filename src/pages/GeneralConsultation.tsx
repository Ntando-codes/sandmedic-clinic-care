import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import doctorChild from "@/assets/doctor-child.jpeg";
import nursePatient from "@/assets/nurse-patient.jpeg";

const consultationServices = [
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

export default function GeneralConsultationPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary py-12 md:py-16">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
                General Consultation
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We offer medical consultations for adults and children. Our nurses and doctors are here to help with check-ups, tests, and treatments.
              </p>
            </div>
            <div className="hidden md:block">
              <img 
                src={doctorChild} 
                alt="Doctor with child patient" 
                className="rounded-lg shadow-lg w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-12 md:py-16 bg-background">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <img 
                src={nursePatient} 
                alt="Nurse caring for patient" 
                className="rounded-lg shadow-lg w-full h-80 object-cover"
              />
            </div>
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold text-foreground mb-6">
                What We Offer
              </h2>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li>• Consultations for adults and children</li>
                <li>• Follow-up and review appointments</li>
                <li>• Antenatal care for expecting mothers</li>
                <li>• Family planning services</li>
                <li>• Blood tests and health checks</li>
                <li>• Wound care and minor procedures</li>
                <li>• Immunizations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Price List */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="medical-container">
          <h2 className="text-2xl font-semibold text-foreground mb-8">
            Prices
          </h2>
          
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="divide-y divide-border">
              {consultationServices.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center px-6 py-4 hover:bg-secondary/50"
                >
                  <span className="text-foreground">{service.name}</span>
                  <span className="font-semibold text-accent">{service.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Simple Note */}
      <section className="py-10 bg-background border-t border-border">
        <div className="medical-container">
          <div className="max-w-2xl">
            <h3 className="text-lg font-medium text-foreground mb-2">
              Your Privacy Matters
            </h3>
            <p className="text-muted-foreground">
              All consultations are private and confidential. Our staff are trained healthcare professionals.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary">
        <div className="medical-container text-center">
          <h2 className="text-2xl font-semibold text-primary-foreground mb-4">
            Need to See a Doctor?
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Book your consultation today.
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
