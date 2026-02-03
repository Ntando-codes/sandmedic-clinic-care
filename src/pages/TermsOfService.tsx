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
              Welcome to SandMedic Healthcare. By using our website, online booking system, digital patient forms, or WhatsApp messaging service, you agree to these Terms. If you do not agree, please do not use our services.
            </p>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">1. About Our Services</h2>
              <p className="text-muted-foreground mb-3">SandMedic Healthcare provides:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Online appointment booking via our website</li>
                <li>Digital patient intake and medical history forms</li>
                <li>WhatsApp appointment confirmations, reminders (48 hours and 2 hours before), and follow-up messages</li>
                <li>General consultation, skincare, aesthetic, and IV drip clinic services</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">2. WhatsApp Messaging</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                When you book an appointment and provide your phone number, you consent to receive WhatsApp messages related to your appointment. These messages include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Booking confirmation</li>
                <li>Appointment reminders (48 hours and 2 hours before your appointment)</li>
                <li>No-show follow-ups</li>
                <li>Appointment changes or cancellations</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                <strong>To opt out:</strong> Reply <span className="font-mono bg-muted px-1 rounded">STOP</span> or <span className="font-mono bg-muted px-1 rounded">UNSUBSCRIBE</span> at any time to stop receiving messages.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">3. Important Medical Disclaimer</h2>
              <p className="text-muted-foreground leading-relaxed">
                <strong>WhatsApp messages are for appointment-related communication only.</strong> Our WhatsApp service does not provide medical advice, diagnosis, or treatment. For medical emergencies, please call emergency services or visit your nearest hospital immediately.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">4. Your Responsibilities</h2>
              <p className="text-muted-foreground mb-3">When using our services, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Provide accurate personal and medical information</li>
                <li>Arrive on time for scheduled appointments</li>
                <li>Notify us at least 24 hours in advance if you need to cancel or reschedule</li>
                <li>Not use our services for spam, fraudulent bookings, or any unlawful purpose</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">5. Appointments and Payments</h2>
              <p className="text-muted-foreground leading-relaxed">
                Booking an appointment is free. Payment for clinical services is due at the time of your visit. We accept cash, card, and medical aid (subject to scheme rules). We reserve the right to introduce online payment in the future.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">6. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content on our website—including text, images, logos, and forms—is owned by SandMedic Healthcare. You may not copy, modify, or distribute any content without our written permission.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">7. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                To the extent permitted by law, SandMedic Healthcare is not liable for damages arising from missed appointments, no-shows, delayed messages, or any issues related to our digital services. Our liability is limited to the fees paid for the specific service in question.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">8. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may suspend or terminate your access to our services if you violate these Terms or engage in abusive behaviour. You may stop using our services at any time.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">9. Changes to These Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update these Terms from time to time. Continued use of our services after changes are posted means you accept the updated Terms. We will notify you of significant changes via our website or WhatsApp.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">10. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms are governed by the laws of the Republic of South Africa. Any disputes shall be subject to the exclusive jurisdiction of the courts of Johannesburg.
              </p>
            </section>

            <section className="border-t border-border pt-6">
              <h2 className="font-serif text-xl text-foreground mb-4">Contact Us</h2>
              <p className="text-muted-foreground mb-2">
                If you have questions about these Terms, please contact us:
              </p>
              <ul className="space-y-1 text-muted-foreground">
                <li>Email: <a href="mailto:info@sandmedic.co.za" className="text-primary hover:underline">info@sandmedic.co.za</a></li>
                <li>Phone: <a href="tel:0678184734" className="text-primary hover:underline">067 818 4734</a></li>
                <li>Address: 50 Tramway Street, Turffontein, Johannesburg South, Gauteng, South Africa</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
