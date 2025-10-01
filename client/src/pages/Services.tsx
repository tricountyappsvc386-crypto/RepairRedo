import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Shield, Wrench } from "lucide-react";

export default function Services() {
  const phoneNumber = "(352) 338-3600";

  const services = [
    {
      title: "Refrigerator Repair",
      description: "Expert repair for all refrigerator brands and models",
      features: [
        "Temperature control issues",
        "Ice maker problems",
        "Water leaks",
        "Strange noises",
        "Door seal replacement"
      ]
    },
    {
      title: "Washer Repair",
      description: "Professional washing machine repair services",
      features: [
        "Won't drain or spin",
        "Excessive vibration",
        "Door won't lock",
        "Water leaks",
        "Drum not turning"
      ]
    },
    {
      title: "Dryer Repair",
      description: "Complete dryer repair and maintenance",
      features: [
        "No heat or insufficient heat",
        "Won't start",
        "Takes too long to dry",
        "Unusual noises",
        "Drum not turning"
      ]
    },
    {
      title: "Oven & Range Repair",
      description: "Gas and electric oven repair services",
      features: [
        "Temperature problems",
        "Burner issues",
        "Self-cleaning failures",
        "Door problems",
        "Ignition system repair"
      ]
    },
    {
      title: "Dishwasher Repair",
      description: "Dishwasher repair and maintenance",
      features: [
        "Won't drain",
        "Poor cleaning results",
        "Door latch problems",
        "Water leaks",
        "Won't start"
      ]
    },
    {
      title: "Microwave Repair",
      description: "Microwave oven repair services",
      features: [
        "No heat",
        "Turntable issues",
        "Door problems",
        "Control panel repair",
        "Unusual noises"
      ]
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Same-Day Service",
      description: "Most repairs completed in one visit"
    },
    {
      icon: Shield,
      title: "Warranty Protected",
      description: "All repairs come with our guarantee"
    },
    {
      icon: Wrench,
      title: "Factory Certified",
      description: "Trained on all major brands"
    },
    {
      icon: Check,
      title: "Upfront Pricing",
      description: "No hidden fees or surprises"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header phoneNumber={phoneNumber} />

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4" data-testid="badge-services">
              Professional Services
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-services-title">
              Our Services
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              For 30+ years, we have built our excellent reputation around Gainesville by providing quality repair service for household appliances of almost any type. We use manufacturer approved parts to ensure that our work is done quickly, properly and lasts for years.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover-elevate transition-all duration-200" data-testid={`card-benefit-${index}`}>
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Appliance Repair
            </h2>
            <p className="text-lg text-muted-foreground">
              We service all major appliances with factory-trained technicians
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <Card className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Hassle Free Service
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-card-foreground">All Credit Cards Accepted</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-card-foreground">Factory Trained Technicians</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-card-foreground">Manufacturer Authorized Parts</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-card-foreground">No Estimate Charge (with repair)</span>
              </div>
            </div>
            <ServiceRequestForm
              trigger={
                <Button size="lg" className="hover-elevate active-elevate-2" data-testid="button-request-service">
                  Request Estimate
                </Button>
              }
            />
          </Card>
        </div>
      </section>

      <Footer
        businessName="Same Day Appliance Repair"
        phoneNumber={phoneNumber}
        email="service@samedayrepair.com"
        address="Gainesville, FL 32601"
      />
    </div>
  );
}
