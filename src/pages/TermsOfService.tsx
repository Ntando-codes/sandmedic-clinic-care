import { Layout } from "@/components/layout/Layout";

export default function TermsOfService() {
  return (
    <Layout>
      <div className="bg-background py-16 md:py-24">
        <div className="medical-container max-w-4xl">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-8">Last updated: 3 February 2026</p>

          <div className="prose prose-gray max-w-none space-y-8">
            <p className="text-foreground leading-relaxed">
              By using our website, online booking system or WhatsApp service you agree to these terms.
            </p>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">1. Services Provided</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Online appointment booking</li>
                <li>Digital patient intake forms</li>
                <li>Automated WhatsApp confirmations, reminders and support</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">2. WhatsApp Messaging</h2>
              <p className="text-muted-foreground leading-relaxed">
                You must explicitly opt-in to receive WhatsApp messages. You may reply STOP or UNSUBSCRIBE at any time to opt out.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">3. No Medical Advice via WhatsApp</h2>
              <p className="text-muted-foreground leading-relaxed">
                WhatsApp communication is for appointment-related matters only. It is not a substitute for professional medical advice, diagnosis or treatment.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">4. User Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to provide accurate information and not misuse the system for spam or fraudulent bookings.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">5. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                Sandmedic Healthcare is not liable for missed appointments, no-shows, or any damages arising from use of our digital services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">6. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These terms are governed by the laws of the Republic of South Africa.
              </p>
            </section>

            <section className="border-t border-border pt-6">
              <p className="text-muted-foreground">
                Contact: <a href="mailto:info@sandmedic.com" className="text-primary hover:underline">info@sandmedic.com</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
