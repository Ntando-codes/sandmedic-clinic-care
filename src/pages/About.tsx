import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import nursePatient from "@/assets/nurse-patient.jpeg";
import communityCare from "@/assets/community-care.jpeg";
import doctorChild from "@/assets/doctor-child.jpeg";

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{
          backgroundImage: `url(${nursePatient})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            About Us
          </h1>
          <p className="hero-subtitle">
            Dedicated to providing compassionate, quality healthcare for our community.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                SandMedic Healthcare was founded with a simple mission: to provide accessible, quality medical care to our community.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We believe that everyone deserves professional healthcare in a comfortable, caring environment. Our clinic combines modern medical practices with old-fashioned care and attention.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From general consultations to specialized IV therapy and aesthetic treatments, we are here to support your health and wellness journey.
              </p>
            </div>
            <div>
              <img 
                src={communityCare} 
                alt="Community care" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="medical-container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">Compassion</h3>
              <p className="text-muted-foreground">
                We treat every patient with kindness and understanding.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">Quality Care</h3>
              <p className="text-muted-foreground">
                Professional healthcare services by trained medical staff.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">Trust</h3>
              <p className="text-muted-foreground">
                Building lasting relationships with our patients and community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 md:py-24 bg-background">
        <div className="medical-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={doctorChild} 
                alt="Our medical team" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                Our Team
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our healthcare team consists of qualified doctors, nurses, and support staff who are passionate about patient care.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We continuously update our skills and knowledge to provide you with the best possible care using modern techniques and equipment.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li>• Qualified medical doctors</li>
                <li>• Registered nurses</li>
                <li>• Trained aesthetic therapists</li>
                <li>• Friendly support staff</li>
              </ul>
            </div>
          </div>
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
            Ready to Experience Our Care?
          </h2>
          <p className="hero-subtitle">
            Book an appointment with us today.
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