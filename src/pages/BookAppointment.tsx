import { Layout } from "@/components/layout/Layout";
import { MedicalFileForm } from "@/components/forms/MedicalFileForm";
import communityCare from "@/assets/community-care.jpeg";

export default function BookAppointmentPage() {
  return (
    <Layout>
      {/* Hero */}
      <section 
        className="hero-section"
        style={{
          backgroundImage: `url(${communityCare})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            Medical File / Mediese Lêer
          </h1>
          <p className="hero-subtitle">
            Complete this form to register as a patient. We will contact you to confirm your appointment.
          </p>
        </div>
      </section>

      {/* Medical Form */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="medical-container">
          <MedicalFileForm />
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-background border-t border-border">
        <div className="medical-container text-center">
          <h3 className="font-serif text-xl text-foreground mb-2">
            Your Information is Private
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We keep your details safe and confidential. All services are provided by trained healthcare staff.
          </p>
        </div>
      </section>
    </Layout>
  );
}
