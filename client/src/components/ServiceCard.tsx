import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  brands: string[];
  isPremium?: boolean;
  isSpecialty?: boolean;
}

export default function ServiceCard({ icon: Icon, title, description, brands, isPremium, isSpecialty }: ServiceCardProps) {
  return (
    <Card className="h-full flex flex-col hover-elevate transition-all duration-200" data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          {(isPremium || isSpecialty) && (
            <Badge 
              variant="secondary" 
              className="bg-accent text-accent-foreground text-xs"
              data-testid="badge-service-type"
            >
              {isPremium ? "Premium Brands" : "Specialty Service"}
            </Badge>
          )}
        </div>
        <CardTitle className="text-xl font-semibold text-card-foreground" data-testid="text-service-title">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1">
        <p className="text-muted-foreground mb-4" data-testid="text-service-description">
          {description}
        </p>
        
        <div className="space-y-2">
          <p className="text-sm font-semibold text-card-foreground">Authorized Service Brands:</p>
          <div className="flex flex-wrap gap-2">
            {brands.map((brand, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-xs"
                data-testid={`badge-brand-${index}`}
              >
                {brand}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          variant="outline" 
          className="w-full hover-elevate active-elevate-2"
          data-testid="button-get-quote"
        >
          Get Expert Quote
        </Button>
      </CardFooter>
    </Card>
  );
}
