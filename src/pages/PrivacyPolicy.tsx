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
              We respect your privacy and are committed to protecting your personal information in accordance with the Protection of Personal Information Act (POPIA).
            </p>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">1. Information We Collect</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Name, surname, ID/passport, cell phone, email</li>
                <li>Medical history, allergies, medical aid details</li>
                <li>Appointment details (date, time, department, service)</li>
                <li>WhatsApp conversation history</li>
                <li>Family members details (repeatable)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">2. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Book and manage appointments</li>
                <li>Send WhatsApp confirmations, reminders (48h & 2h), and no-show follow-ups</li>
                <li>Generate and store digital patient forms</li>
                <li>Provide clinical care and follow-up</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">3. Sharing Your Information</h2>
              <p className="text-muted-foreground mb-3">We only share data with:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Meta (WhatsApp) – for messaging only</li>
                <li>Supabase – secure database hosting with Row Level Security</li>
                <li>n8n – automation of reminders and workflows</li>
              </ul>
              <p className="text-muted-foreground mt-3 font-medium">We never sell your personal information.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">4. Your Rights (POPIA)</h2>
              <p className="text-muted-foreground mb-3">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Access, correct, or delete your data</li>
                <li>Withdraw consent for WhatsApp messages</li>
                <li>Lodge a complaint with the Information Regulator</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-foreground mb-4">5. Data Security & Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                All data is encrypted in transit and at rest. We retain medical records for the legally required period and delete non-essential data upon request.
              </p>
            </section>

            <section className="border-t border-border pt-6">
              <p className="text-muted-foreground">
                Contact: <a href="mailto:privacy@sandmedic.com" className="text-primary hover:underline">privacy@sandmedic.com</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
