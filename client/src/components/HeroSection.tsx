import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@assets/generated_images/Premium_luxury_kitchen_hero_image_cf9fc88e.png";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  phoneNumber: string;
  serviceAreas: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export default function HeroSection({ title, subtitle, phoneNumber, serviceAreas, stats }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-background">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional kitchen appliances" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 text-center">
        <Badge 
          variant="secondary" 
          className="mb-6 bg-destructive/90 text-destructive-foreground backdrop-blur-sm border-destructive-border px-4 py-1.5 text-sm font-semibold"
          data-testid="badge-emergency-available"
        >
          24/7 Emergency Service Available
        </Badge>
        
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight" data-testid="text-hero-title">
          {title}
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 mb-3 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          {subtitle}
        </p>
        
        <p className="text-base text-white/80 mb-8" data-testid="text-service-areas">
          Service Areas: {serviceAreas}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            variant="default"
            className="bg-primary text-primary-foreground border border-primary-border hover-elevate active-elevate-2 min-w-[200px]"
            data-testid="button-schedule-service"
          >
            Schedule Premium Service
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="backdrop-blur-sm bg-white/10 text-white border-white/30 hover-elevate active-elevate-2 min-w-[200px]"
            data-testid="button-call-now"
          >
            <Phone className="w-4 h-4 mr-2" />
            {phoneNumber}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
