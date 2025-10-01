import { Link, useLocation } from "wouter";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { useState } from "react";

interface HeaderProps {
  phoneNumber: string;
}

export default function Header({ phoneNumber }: HeaderProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/tips", label: "Tips" },
    { path: "/testimonials", label: "Testimonials" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <span className="text-xl font-bold text-foreground hover:text-primary transition-colors cursor-pointer" data-testid="link-logo">
              Same Day Appliance Repair
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.path)
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="hover-elevate active-elevate-2"
              data-testid="button-call-header"
            >
              <a href={`tel:${phoneNumber.replace(/\D/g, "")}`}>
                <Phone className="w-4 h-4 mr-2" />
                {phoneNumber}
              </a>
            </Button>
            <ServiceRequestForm
              trigger={
                <Button 
                  size="sm" 
                  variant="default"
                  className="hover-elevate active-elevate-2"
                  data-testid="button-request-header"
                >
                  Request Service
                </Button>
              }
            />
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border" data-testid="mobile-menu">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link 
                  key={item.path} 
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                  data-testid={`link-mobile-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 px-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="w-full hover-elevate active-elevate-2"
                >
                  <a href={`tel:${phoneNumber.replace(/\D/g, "")}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    {phoneNumber}
                  </a>
                </Button>
                <ServiceRequestForm
                  trigger={
                    <Button 
                      size="sm" 
                      variant="default"
                      className="w-full hover-elevate active-elevate-2"
                    >
                      Request Service
                    </Button>
                  }
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
