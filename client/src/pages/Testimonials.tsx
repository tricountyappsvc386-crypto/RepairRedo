import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const phoneNumber = "(352) 338-3600";

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Gainesville, FL",
      rating: 5,
      text: "Other companies in Gainesville and Ocala wanted big money for appliance repairs and had service delays during the week. Same Day Appliance Service came out in 20 minutes (on a Saturday) and repaired everything.",
      service: "Refrigerator Repair"
    },
    {
      name: "Michael Davis",
      location: "Alachua, FL",
      rating: 5,
      text: "Excellent service! The technician was professional, knowledgeable, and fixed our washer on the first visit. They explained everything clearly and the pricing was very fair.",
      service: "Washer Repair"
    },
    {
      name: "Jennifer Martinez",
      location: "Newberry, FL",
      rating: 5,
      text: "I've used their services three times now and have always been impressed. Fast response, quality work, and they use genuine parts. Highly recommend!",
      service: "Multiple Services"
    },
    {
      name: "Robert Thompson",
      location: "Gainesville, FL",
      rating: 5,
      text: "Our Sub-Zero refrigerator stopped cooling and we were worried about the cost. The technician diagnosed the issue quickly, had the part on the truck, and had us up and running in under an hour.",
      service: "Sub-Zero Repair"
    },
    {
      name: "Lisa Anderson",
      location: "High Springs, FL",
      rating: 5,
      text: "After a terrible experience with another company, I called Same Day Appliance Repair. They were professional, on time, and fixed our dryer for a reasonable price. Will definitely use them again!",
      service: "Dryer Repair"
    },
    {
      name: "David Wilson",
      location: "Gainesville, FL",
      rating: 5,
      text: "The technician was courteous, explained the problem clearly, and completed the repair efficiently. The follow-up service to ensure everything was working properly was greatly appreciated.",
      service: "Oven Repair"
    },
    {
      name: "Emily Brown",
      location: "Archer, FL",
      rating: 5,
      text: "I appreciate their honesty. Instead of trying to upsell me, they suggested a simple fix that saved me hundreds. That's the kind of integrity that earns lifetime customers.",
      service: "Dishwasher Repair"
    },
    {
      name: "James Miller",
      location: "Micanopy, FL",
      rating: 5,
      text: "Emergency service on Christmas Eve! Our refrigerator went out and they came right away. Professional service even during the holidays. We're so grateful!",
      service: "Emergency Service"
    },
    {
      name: "Patricia Garcia",
      location: "Gainesville, FL",
      rating: 5,
      text: "30+ years in business and it shows. The technician had seen our exact issue before and knew exactly what to do. Fixed in 30 minutes. Exceptional service!",
      service: "Refrigerator Repair"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header phoneNumber={phoneNumber} />

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4" data-testid="badge-testimonials">
              Customer Reviews
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
              What Our Customers Say
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers throughout Gainesville and surrounding areas have to say about our service.
            </p>
          </div>

          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">4.9/5</div>
              <div className="flex gap-1 justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="h-16 w-px bg-border"></div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate transition-all duration-200 relative" data-testid={`card-testimonial-${index}`}>
                <CardContent className="pt-6">
                  <div className="absolute top-4 right-4 text-primary/20">
                    <Quote className="w-12 h-12" />
                  </div>
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground mb-4 relative z-10">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {testimonial.service}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Experience the Same Quality Service
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of satisfied customers who trust us with their appliance repairs. Same-day service available throughout Gainesville and surrounding areas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ServiceRequestForm
              trigger={
                <Button size="lg" className="hover-elevate active-elevate-2" data-testid="button-request-testimonials">
                  Request Service
                </Button>
              }
            />
            <Button 
              size="lg" 
              variant="outline"
              asChild
              className="hover-elevate active-elevate-2"
              data-testid="button-call-testimonials"
            >
              <a href={`tel:${phoneNumber.replace(/\D/g, '')}`}>
                Call {phoneNumber}
              </a>
            </Button>
          </div>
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
