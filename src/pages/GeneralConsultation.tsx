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
      <section 
        className="hero-section"
        style={{
          backgroundImage: `url(${doctorChild})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            General Consultation
          </h1>
          <p className="hero-subtitle">
            Professional medical consultations for adults and children.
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
                <li>• Consultations for adults and children</li>
                <li>• Follow-up and review appointments</li>
                <li>• Antenatal care for expecting mothers</li>
                <li>• Family planning services</li>
                <li>• Blood tests and health checks</li>
                <li>• Wound care and minor procedures</li>
                <li>• Immunizations</li>
              </ul>
              <Link to="/book-appointment">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Book Consultation
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src={nursePatient} 
                alt="Caring for patients" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Price List */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="medical-container">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8 text-center">
            Prices
          </h2>
          
          <div className="bg-card border border-border rounded-lg overflow-hidden max-w-3xl mx-auto">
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

      {/* Privacy Note */}
      <section className="py-12 bg-background border-t border-border">
        <div className="medical-container text-center">
          <h3 className="font-serif text-xl text-foreground mb-2">
            Your Privacy Matters
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All consultations are private and confidential. Our staff are trained healthcare professionals.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section 
        className="hero-section min-h-[40vh]"
        style={{
          backgroundImage: `url(${doctorChild})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2 className="hero-title text-3xl md:text-4xl">
            Need to See a Doctor?
          </h2>
          <p className="hero-subtitle">
            Book your consultation today.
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