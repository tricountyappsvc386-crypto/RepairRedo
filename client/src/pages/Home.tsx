import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import EmergencyBanner from "@/components/EmergencyBanner";
import ServiceCard from "@/components/ServiceCard";
import BrandCard from "@/components/BrandCard";
import StatsCard from "@/components/StatsCard";
import Footer from "@/components/Footer";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { Refrigerator, WashingMachine, Wind, Flame, WineOff, AlertCircle, Clock, Shield, Award, Wrench, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const phoneNumber = "(352) 338-3600";

  const services = [
    {
      icon: Refrigerator,
      title: "Refrigerator Repair Gainesville",
      description: "Expert refrigerator repair service in Gainesville, FL. Your trusted local fridge repairman for all major brands including Sub-Zero, KitchenAid, GE, LG, Whirlpool, Samsung, and Maytag. Same-day refrigerator repair near you.",
      brands: ["Sub-Zero", "KitchenAid", "GE", "LG", "Whirlpool", "Samsung"],
      isPremium: true
    },
    {
      icon: WineOff,
      title: "Wine Cooler Repair",
      description: "Specialized wine cooler and beverage refrigeration repair. Temperature control, humidity systems, and cooling components for premium wine storage.",
      brands: ["Sub-Zero", "Wine Enthusiast", "Avalon Bay", "Vinotemp"],
      isSpecialty: true
    },
    {
      icon: WashingMachine,
      title: "Washer Repair Near Me",
      description: "Professional washing machine repair service in Gainesville and surrounding areas. Fix drainage issues, motor problems, and cycle malfunctions with same-day service.",
      brands: ["Maytag", "Whirlpool", "GE", "LG", "Samsung", "Bosch"]
    },
    {
      icon: Wind,
      title: "Dryer Repair Gainesville",
      description: "Expert dryer repair service in Gainesville, FL. Repair heating elements, motors, lint systems, and ventilation issues. Gas and electric models with same-day service available.",
      brands: ["Maytag", "Whirlpool", "GE", "LG", "Samsung", "Kenmore"]
    },
    {
      icon: Flame,
      title: "Oven & Range Repair Near Me",
      description: "Professional oven and range repair service in Gainesville, FL. Gas and electric models, heating elements, temperature control, and ignition systems with same-day service.",
      brands: ["Wolf", "Sub-Zero", "KitchenAid", "Viking", "GE", "Whirlpool"],
      isPremium: true
    },
    {
      icon: AlertCircle,
      title: "Emergency Appliance Repair",
      description: "Same-day emergency appliance repair service in Gainesville, FL. Available 7 days a week for all major household appliances. Your local emergency appliance repairman when you need help fast.",
      brands: ["All Brands", "24/7 Service", "Same Day", "Emergency"]
    }
  ];

  const premiumBrands = [
    {
      name: "Sub-Zero",
      tagline: "The Kitchen That Inspires",
      description: "Pioneering dual refrigeration technology with advanced air purification systems. Factory-certified technicians ensure optimal performance for your 20+ year investment.",
      specialties: ["Built-in Refrigeration", "Wine Storage", "Ice Makers", "Freezer Columns"],
      warranty: "2-Year Full Warranty + Extended Service",
      isPremium: true
    },
    {
      name: "Wolf",
      tagline: "Wolf Cooking Excellence",
      description: "Signature red knobs and restaurant-quality performance define Wolf's precision cooking systems. Professional-grade equipment for the discerning chef.",
      specialties: ["Gas Ranges", "Dual Fuel Ranges", "Cooktops", "Wall Ovens"],
      warranty: "Full Parts & Labor Coverage",
      isPremium: true
    },
    {
      name: "KitchenAid",
      tagline: "Premium Kitchen Innovation",
      description: "Iconic design meets modern innovation with 40+ color options, smart connectivity, and commercial-style performance for the contemporary kitchen.",
      specialties: ["Stand Mixers", "Refrigeration", "Dishwashers", "Cooking Appliances"],
      warranty: "Comprehensive Service Protection",
      isPremium: true
    },
    {
      name: "Viking",
      tagline: "Professional Performance Heritage",
      description: "Where culinary traditions meet professional excellence. Viking represents the heart of the home kitchen with commercial-grade durability and timeless design.",
      specialties: ["Professional Ranges", "Outdoor Grills", "Ventilation Systems", "Refrigeration"],
      warranty: "Professional Service Network",
      isPremium: true
    },
    {
      name: "GE",
      tagline: "We Bring Good Things to Life",
      description: "Innovative technology and reliable performance for over 100 years. GE appliances combine smart features with dependable engineering for modern homes.",
      specialties: ["Refrigeration", "Cooking Appliances", "Laundry", "Dishwashers"],
      warranty: "Comprehensive Parts & Service"
    },
    {
      name: "LG",
      tagline: "Life's Good Innovation",
      description: "Cutting-edge technology meets stylish design. LG delivers innovative solutions with smart connectivity and premium performance for the modern lifestyle.",
      specialties: ["Smart Refrigeration", "Cooking Ranges", "Washer/Dryer", "Air Conditioning"],
      warranty: "Extended Service Protection"
    },
    {
      name: "Samsung",
      tagline: "Next Level Performance",
      description: "Revolutionary technology and sleek design define Samsung's premium appliance line. Smart features and innovative engineering for the connected home.",
      specialties: ["Smart Refrigeration", "Cooking Solutions", "Laundry Technology", "Home Integration"],
      warranty: "Smart Service Network"
    },
    {
      name: "Whirlpool",
      tagline: "Innovation for Every Home",
      description: "Trusted for over 100 years, Whirlpool delivers dependable performance and innovative features. America's most trusted appliance brand for families.",
      specialties: ["Laundry Solutions", "Refrigeration", "Cooking Appliances", "Dishwashers"],
      warranty: "Comprehensive Service Coverage"
    },
    {
      name: "Maytag",
      tagline: "Built to Last",
      description: "Engineered for durability and reliability, Maytag appliances are built to handle whatever life throws at them. Dependable performance for hardworking families.",
      specialties: ["Washers & Dryers", "Refrigeration", "Dishwashers", "Cooking Appliances"],
      warranty: "10-Year Limited Parts Warranty"
    }
  ];

  const whyChooseStats = [
    {
      icon: Clock,
      title: "Same-Day Service",
      description: "Available for urgent repairs"
    },
    {
      icon: Shield,
      title: "100% Satisfaction",
      description: "Guaranteed quality service"
    },
    {
      icon: Award,
      title: "Certified Technicians",
      description: "Factory-trained professionals"
    },
    {
      icon: Wrench,
      title: "30+ Years Experience",
      description: "Serving Gainesville families"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header phoneNumber={phoneNumber} />
      <HeroSection
        title="Same Day Appliance Repair Gainesville"
        subtitle="Your local, trusted source for reliable appliance repair services with 30+ years of experience. We specialize in premium brands with unparalleled expertise and same-day service."
        phoneNumber={phoneNumber}
        serviceAreas="Gainesville, Alachua, Newberry, High Springs, Archer, and all surrounding areas"
        stats={[
          { label: "Satisfaction Guarantee", value: "100%" },
          { label: "Same-Day Service", value: "Available" },
          { label: "Rating", value: "4.9/5" },
          { label: "Reviews", value: "500+" }
        ]}
      />

      <EmergencyBanner phoneNumber={phoneNumber} />

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-services-title">
              Appliance Repair Services Gainesville
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Professional appliance repair service in Gainesville, FL. Your trusted local appliance repairman with certified technicians, genuine parts, and 100% guaranteed satisfaction for all major appliances.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary mb-2">Luxury Brand Specialists</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-brands-title">
              Premium Brands We Service
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Specialized expertise in luxury appliance brands with factory-trained technicians and genuine OEM parts.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premiumBrands.map((brand, index) => (
              <BrandCard key={index} {...brand} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary mb-2">Premium Service Excellence</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-why-choose-title">
              Why Choose Our Service
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Experience the difference of working with Gainesville's premier appliance repair specialists. Premium service for premium appliances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="stat-repairs">
              <div className="text-4xl font-bold text-primary mb-2">30,000+</div>
              <div className="text-sm text-muted-foreground">Repairs Completed</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="stat-satisfaction">
              <div className="text-4xl font-bold text-primary mb-2">98.5%</div>
              <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="stat-emergency">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Emergency Service</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border border-card-border" data-testid="stat-experience">
              <div className="text-4xl font-bold text-primary mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseStats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary mb-2">Northeast Florida Coverage</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-service-areas-title">
              Service Areas
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Proudly serving Alachua County and surrounding areas with professional appliance repair services.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-8 rounded-lg border border-card-border">
              <h3 className="text-xl font-bold text-card-foreground mb-4" data-testid="text-area-alachua">
                Alachua County
              </h3>
              <p className="text-muted-foreground mb-4">
                Gainesville, Alachua, Newberry, High Springs, Archer, Micanopy, Hawthorne, and surrounding areas
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg border border-card-border">
              <h3 className="text-xl font-bold text-card-foreground mb-4" data-testid="text-area-surrounding">
                Surrounding Areas
              </h3>
              <p className="text-muted-foreground mb-4">
                Ocala, Lake City, Palatka, Starke, and nearby communities
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready for Premium Service?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Experience the difference of working with certified luxury appliance specialists. Same-day service available for emergency repairs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ServiceRequestForm 
              trigger={
                <Button 
                  size="lg"
                  variant="secondary"
                  className="bg-background text-foreground hover-elevate active-elevate-2 min-w-[220px]"
                  data-testid="button-schedule-footer"
                >
                  Schedule Service Online
                </Button>
              }
            />
            <Button 
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover-elevate active-elevate-2 min-w-[220px]"
              asChild
              data-testid="button-call-footer"
            >
              <a href={`tel:${phoneNumber.replace(/\D/g, '')}`}>
                <Phone className="w-5 h-5 mr-2" />
                Call Now: {phoneNumber}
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
