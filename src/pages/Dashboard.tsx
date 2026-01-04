import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Lock, Bell, LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  return (
    <Layout>
      <section className="min-h-[60vh] flex items-center justify-center bg-secondary">
        <div className="medical-container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-primary-light mx-auto flex items-center justify-center mb-8">
              <LayoutDashboard className="h-10 w-10 text-primary" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Patient Dashboard
            </h1>
            
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-6">
              <Lock className="h-4 w-4" />
              Coming Soon
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We're building a secure patient portal where you'll be able to view your appointment history, access medical records, and manage your healthcare journey with SandMedic.
            </p>
            
            <div className="bg-card rounded-xl border border-border p-6 mb-8">
              <h3 className="font-semibold text-foreground mb-4 flex items-center justify-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Features in Development
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Appointment Management
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Medical History Access
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Treatment Records
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Secure Messaging
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-appointment">
                <Button size="lg" className="bg-accent hover:bg-accent-dark text-accent-foreground">
                  Book Appointment
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
