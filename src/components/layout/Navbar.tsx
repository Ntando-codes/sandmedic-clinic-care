import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Facebook, Instagram, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/healthcare-logo.jpeg";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "General Consultation", href: "/general-consultation" },
  { label: "Skincare & Aesthetic", href: "/skincare-aesthetic" },
  { label: "IV Drip Clinic", href: "/iv-drip-clinic" },
  { label: "Price List", href: "/price-list" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top banner with clinic name */}
      <div className="bg-white border-b border-border">
        <div className="medical-container">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <h2 className="font-serif text-lg md:text-xl text-primary font-semibold tracking-wide hidden sm:block">
              SandMedic Healthcare
            </h2>
            <div className="flex items-center gap-4">
              <a href="tel:0678184734" className="flex items-center gap-2 text-primary hover:text-primary/80">
                <Phone className="h-4 w-4" />
                <span className="font-medium">067 818 4734</span>
              </a>
              <Link to="/staff-login">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/5 gap-2">
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Staff Login</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="medical-container bg-white">
        <div className="flex items-center justify-between h-24">
          {/* Logo - Much bigger */}
          <Link to="/" className="flex items-center">
            <img 
              src={logo} 
              alt="SandMedic Healthcare" 
              className="h-20 md:h-24 w-auto object-contain" 
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === item.href
                    ? "text-primary"
                    : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden xl:block">
            <Link to="/book-appointment">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground uppercase tracking-wider px-6">
                Book Appointment
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="xl:hidden py-4 border-t border-border bg-white">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium py-2 transition-colors hover:text-primary ${
                    location.pathname === item.href
                      ? "text-primary"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <Link to="/book-appointment" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-base py-6 uppercase tracking-wider">
                    Book Appointment
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}