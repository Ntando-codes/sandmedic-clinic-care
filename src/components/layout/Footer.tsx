import { Link } from "react-router-dom";
import { Phone, Mail, Globe, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import logo from "@/assets/healthcare-logo.jpeg";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="medical-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="SandMedic Healthcare" className="h-16 w-auto bg-background rounded-lg p-2" />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Professional IV Drip & Medical Care You Can Trust. Administered by trained healthcare professionals in a sterile environment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/iv-drip-clinic" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  IV Drip Clinic
                </Link>
              </li>
              <li>
                <Link to="/price-list" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Price List
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:0678184734" className="hover:text-primary-foreground transition-colors">
                  067 818 4734
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@sandmedic.co.za" className="hover:text-primary-foreground transition-colors">
                  info@sandmedic.co.za
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Globe className="h-4 w-4 flex-shrink-0" />
                <a href="https://www.sandmedic.co.za" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                  www.sandmedic.co.za
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Follow us for health tips and updates.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} SandMedic Healthcare. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-primary-foreground/60">
              <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
