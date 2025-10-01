import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatsCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor?: string;
}

export default function StatsCard({ icon: Icon, title, description, iconColor = "text-primary" }: StatsCardProps) {
  return (
    <Card className="text-center h-full hover-elevate transition-all duration-200" data-testid={`card-stats-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="pb-3">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-3">
          <Icon className={`w-8 h-8 ${iconColor}`} />
        </div>
        <CardTitle className="text-lg font-semibold text-card-foreground" data-testid="text-stats-title">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground" data-testid="text-stats-description">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
