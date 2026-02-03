import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, Facebook, Instagram } from "lucide-react";

export const Footer = forwardRef<HTMLElement>(function Footer(_, ref) {
  return (
    <footer ref={ref} className="bg-primary text-primary-foreground">
      <div className="medical-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h4 className="font-serif text-xl mb-4">SandMedic Healthcare</h4>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Professional medical care, IV drips, and skincare treatments in a safe environment.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/general-consultation" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  General Consultation
                </Link>
              </li>
              <li>
                <Link to="/skincare-aesthetic" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Skincare & Aesthetic
                </Link>
              </li>
              <li>
                <Link to="/iv-drip-clinic" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  IV Drip Clinic
                </Link>
              </li>
              <li>
                <Link to="/price-list" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Price List
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:0678184734" className="hover:text-primary-foreground">
                  067 818 4734
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@sandmedic.co.za" className="hover:text-primary-foreground">
                  info@sandmedic.co.za
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-primary-foreground/80">
              Mon - Sat: 8am - 6pm
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/60 text-center">
            © {new Date().getFullYear()} SandMedic Healthcare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
});