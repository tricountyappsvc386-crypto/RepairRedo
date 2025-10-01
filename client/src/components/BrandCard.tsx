import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BrandCardProps {
  logo?: string;
  name: string;
  tagline: string;
  description: string;
  specialties: string[];
  warranty: string;
  isPremium?: boolean;
}

export default function BrandCard({ logo, name, tagline, description, specialties, warranty, isPremium }: BrandCardProps) {
  return (
    <Card className="h-full hover-elevate transition-all duration-200" data-testid={`card-brand-${name.toLowerCase()}`}>
      <CardHeader className="space-y-4">
        {isPremium && (
          <Badge 
            variant="secondary" 
            className="w-fit bg-chart-4/20 text-chart-4 border-chart-4/30"
            data-testid="badge-premium"
          >
            Premium Brand
          </Badge>
        )}
        {logo ? (
          <img 
            src={logo} 
            alt={`${name} Logo`} 
            className="h-16 w-auto object-contain"
            data-testid="img-brand-logo"
          />
        ) : (
          <h3 className="text-2xl font-bold text-card-foreground" data-testid="text-brand-name">
            {name}
          </h3>
        )}
        <p className="text-sm font-semibold text-primary" data-testid="text-brand-tagline">
          {tagline}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground" data-testid="text-brand-description">
          {description}
        </p>
        
        <div className="space-y-2">
          <p className="text-sm font-semibold text-card-foreground">Service Specialties:</p>
          <ul className="space-y-1">
            {specialties.map((specialty, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-center gap-2" data-testid={`text-specialty-${index}`}>
                <span className="text-primary">•</span>
                {specialty}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="pt-2 border-t border-border">
          <p className="text-xs font-semibold text-chart-3" data-testid="text-warranty">
            {warranty}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
