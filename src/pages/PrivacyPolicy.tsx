import { Layout } from "@/components/layout/Layout";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <div className="bg-background py-16 md:py-24">
        <div className="medical-container max-w-4xl">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-8">Last updated: 3 February 2026</p>

          <div className="prose prose-gray max-w-none space-y-8">
            <p className="text-foreground leading-relaxed">
              SandMedic Healthcare ("we", "us", "our") respects your privacy and is committed to protecting your personal information in accordance with the Protection of Personal Information Act (POPIA) of South Africa.
            </p>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">1. Information We Collect</h2>
              <p className="text-muted-foreground mb-3">When you use our services, we collect:</p>
              
              <h3 className="font-medium text-foreground mt-4 mb-2">Personal Information</h3>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Full name, title, ID number or passport number</li>
                <li>Phone number, email address, home and work addresses</li>
                <li>Date of birth, gender, marital status, occupation</li>
                <li>Emergency contact details</li>
                <li>Family member details (when added to your file)</li>
              </ul>

              <h3 className="font-medium text-foreground mt-4 mb-2">Medical Information</h3>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Medical history, allergies, chronic conditions</li>
                <li>Medical aid details (scheme name, plan, member number)</li>
                <li>Clinical notes from consultations</li>
              </ul>

              <h3 className="font-medium text-foreground mt-4 mb-2">Appointment Information</h3>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Appointment date, time, service type, and department</li>
                <li>WhatsApp conversation history related to appointments</li>
              </ul>

              <h3 className="font-medium text-foreground mt-4 mb-2">Technical Information</h3>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>IP address, browser type, device information</li>
                <li>Website usage data and cookies</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-3">We use your information to:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Provide healthcare services:</strong> Book and manage appointments, deliver clinical care, maintain medical records</li>
                <li><strong>Send appointment communications:</strong> Confirmation messages, reminders (48 hours and 2 hours before), and no-show follow-ups via WhatsApp</li>
                <li><strong>Process medical aid claims:</strong> Submit claims on your behalf where applicable</li>
                <li><strong>Improve our services:</strong> Analyse usage patterns to enhance the patient experience</li>
                <li><strong>Comply with legal obligations:</strong> Maintain records as required by South African healthcare regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">3. WhatsApp Messaging</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                When you book an appointment and provide your phone number, you opt in to receive WhatsApp messages for appointment-related communications. We use the <strong>Meta WhatsApp Business API</strong> to send these messages.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                <strong>You can opt out at any time</strong> by replying <span className="font-mono bg-muted px-1 rounded">STOP</span> or <span className="font-mono bg-muted px-1 rounded">UNSUBSCRIBE</span> to any of our WhatsApp messages.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                WhatsApp messages are for appointment scheduling only. We will never send marketing, spam, or unsolicited content.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">4. Who We Share Your Information With</h2>
              <p className="text-muted-foreground mb-3">We only share your data with trusted service providers:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Meta (WhatsApp):</strong> To deliver appointment messages via WhatsApp Business API</li>
                <li><strong>Our hosting provider:</strong> Secure, encrypted database hosting with strict access controls</li>
                <li><strong>Medical aid schemes:</strong> When submitting claims on your behalf (with your consent)</li>
              </ul>
              <p className="text-muted-foreground mt-3 font-medium">
                We never sell, rent, or trade your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">5. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement industry-standard security measures to protect your data:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground mt-3">
                <li>Encryption in transit (HTTPS/TLS) and at rest</li>
                <li>Row-level security ensuring you can only access your own data</li>
                <li>Regular security audits and access logging</li>
                <li>Staff training on data protection and confidentiality</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">6. Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                We retain your medical records for the period required by South African law (typically 5 years for adults, or until a minor turns 21). Appointment and conversation data is retained for up to 24 months. You may request deletion of non-essential data at any time.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">7. Your Rights (POPIA)</h2>
              <p className="text-muted-foreground mb-3">Under POPIA, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong>Deletion:</strong> Request deletion of your data (subject to legal retention requirements)</li>
                <li><strong>Withdraw consent:</strong> Opt out of WhatsApp messages at any time</li>
                <li><strong>Lodge a complaint:</strong> Contact the Information Regulator if you believe your rights have been violated</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">8. Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website uses essential cookies to enable core functionality. We do not use advertising or tracking cookies. You can disable cookies in your browser settings, but this may affect website functionality.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">9. Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are available to all ages. For patients under 18, a parent or legal guardian must provide consent and complete the patient registration form.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">10. Changes to This Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. Significant changes will be communicated via our website. Continued use of our services after changes are posted means you accept the updated policy.
              </p>
            </section>

            <section className="border-t border-border pt-6">
              <h2 className="font-serif text-xl text-foreground mb-4">Contact Us</h2>
              <p className="text-muted-foreground mb-2">
                For privacy-related enquiries or to exercise your rights, contact us:
              </p>
              <ul className="space-y-1 text-muted-foreground">
                <li>Email: <a href="mailto:privacy@sandmedic.co.za" className="text-primary hover:underline">privacy@sandmedic.co.za</a></li>
                <li>Phone: <a href="tel:0678184734" className="text-primary hover:underline">067 818 4734</a></li>
                <li>Address: 50 Tramway Street, Turffontein, Johannesburg South, Gauteng, South Africa</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                <strong>Information Regulator (South Africa):</strong><br />
                <a href="https://www.justice.gov.za/inforeg/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.justice.gov.za/inforeg</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
