import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const phoneNumber = "(352) 338-3600";
  const email = "service@samedayrepair.com";

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      detail: phoneNumber,
      action: `tel:${phoneNumber.replace(/\D/g, '')}`,
      description: "24/7 Emergency Service Available"
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: email,
      action: `mailto:${email}`,
      description: "We'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Service Area",
      detail: "Gainesville, FL",
      description: "Serving Alachua County & surrounding areas"
    },
    {
      icon: Clock,
      title: "Business Hours",
      detail: "Mon-Sat: 8AM-6PM",
      description: "Emergency service available 24/7"
    }
  ];

  const serviceAreas = [
    "Gainesville",
    "Alachua",
    "Newberry",
    "High Springs",
    "Archer",
    "Micanopy",
    "Hawthorne",
    "Waldo",
    "Evinston",
    "Cross Creek",
    "Island Grove",
    "Melrose"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header phoneNumber={phoneNumber} />

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4" data-testid="badge-contact">
              Get In Touch
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-contact-title">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Need appliance repair service? We're here to help! Contact us today for fast, professional service throughout Gainesville and surrounding areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover-elevate transition-all duration-200" data-testid={`card-contact-${index}`}>
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <method.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{method.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  {method.action ? (
                    <a 
                      href={method.action}
                      className="text-primary font-semibold hover:underline block mb-2"
                      data-testid={`link-contact-${index}`}
                    >
                      {method.detail}
                    </a>
                  ) : (
                    <p className="text-card-foreground font-semibold mb-2">{method.detail}</p>
                  )}
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Request Service Online
            </h2>
            <p className="text-lg text-muted-foreground">
              Fill out our service request form and we'll contact you shortly to schedule your repair.
            </p>
          </div>

          <div className="flex justify-center">
            <ServiceRequestForm
              trigger={
                <Card className="w-full max-w-md p-8 cursor-pointer hover-elevate transition-all duration-200" data-testid="card-request-form">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-card-foreground mb-3">Get Started</h3>
                    <p className="text-muted-foreground mb-6">
                      Click here to fill out our service request form
                    </p>
                    <div className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold">
                      Open Request Form
                    </div>
                  </div>
                </Card>
              }
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Service Areas
            </h2>
            <p className="text-lg text-muted-foreground">
              Proudly serving Alachua County and surrounding communities
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {serviceAreas.map((area, index) => (
              <div 
                key={index}
                className="text-center p-4 bg-card rounded-lg border border-card-border hover-elevate transition-all duration-200"
                data-testid={`text-service-area-${index}`}
              >
                <MapPin className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="font-medium text-card-foreground">{area}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              Don't see your area listed? Give us a call at{" "}
              <a 
                href={`tel:${phoneNumber.replace(/\D/g, '')}`}
                className="text-primary font-semibold hover:underline"
              >
                {phoneNumber}
              </a>
              {" "}to check if we service your location.
            </p>
          </div>
        </div>
      </section>

      <Footer
        businessName="Same Day Appliance Repair"
        phoneNumber={phoneNumber}
        email={email}
        address="Gainesville, FL 32601"
      />
    </div>
  );
}
