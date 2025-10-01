import { Phone, Mail, MapPin } from "lucide-react";

interface FooterProps {
  businessName: string;
  phoneNumber: string;
  email: string;
  address: string;
}

export default function Footer({ businessName, phoneNumber, email, address }: FooterProps) {
  const services = [
    "Refrigerator Repair",
    "Washer Repair",
    "Dryer Repair",
    "Oven & Range Repair",
    "Dishwasher Repair",
    "Emergency Service"
  ];

  const serviceAreas = [
    "Gainesville",
    "Alachua",
    "Newberry",
    "High Springs",
    "Archer",
    "Micanopy"
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4" data-testid="text-footer-business-name">
              {businessName}
            </h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              30+ years of excellence in appliance repair service in Gainesville and surrounding areas.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm" data-testid="text-footer-phone">
                <Phone className="w-4 h-4" />
                <span>{phoneNumber}</span>
              </div>
              <div className="flex items-center gap-2 text-sm" data-testid="text-footer-email">
                <Mail className="w-4 h-4" />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm" data-testid="text-footer-address">
                <MapPin className="w-4 h-4" />
                <span>{address}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer" data-testid={`link-service-${index}`}>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {serviceAreas.map((area, index) => (
                <li key={index} className="text-sm text-primary-foreground/80" data-testid={`text-area-${index}`}>
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">About</h4>
            <ul className="space-y-2">
              <li className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer">
                About Us
              </li>
              <li className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer">
                Testimonials
              </li>
              <li className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer">
                Contact
              </li>
              <li className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6 text-center">
          <p className="text-sm text-primary-foreground/60" data-testid="text-footer-copyright">
            © {new Date().getFullYear()} {businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
