import { Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import emergencyIcon from "@assets/generated_images/Emergency_service_badge_icon_7f16e9a1.png";

interface EmergencyBannerProps {
  phoneNumber: string;
}

export default function EmergencyBanner({ phoneNumber }: EmergencyBannerProps) {
  return (
    <section className="py-12 bg-muted">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-card border-l-4 border-l-destructive rounded-lg p-8 shadow-md">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <img 
                src={emergencyIcon} 
                alt="Emergency Service" 
                className="w-20 h-20"
                data-testid="img-emergency-icon"
              />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold text-card-foreground mb-2" data-testid="text-emergency-title">
                Emergency Appliance Repair
              </h2>
              <p className="text-muted-foreground mb-4" data-testid="text-emergency-description">
                Refrigerator not cooling? Freezer defrosting? We're available 24/7 for emergency repairs!
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
                  <Clock className="w-4 h-4 text-destructive" />
                  <span>24/7 Available</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
                  <span className="text-destructive">•</span>
                  <span>Same Day Service</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <Button 
                size="lg"
                variant="destructive"
                className="hover-elevate active-elevate-2 min-w-[240px]"
                data-testid="button-call-emergency"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Emergency: {phoneNumber}
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="hover-elevate active-elevate-2 min-w-[240px]"
                data-testid="button-schedule-emergency"
              >
                Schedule Service Today
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                *Emergency service rates may apply after hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
