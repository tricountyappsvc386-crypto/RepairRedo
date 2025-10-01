import StatsCard from "../StatsCard";
import { Clock } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-6 max-w-xs">
      <StatsCard
        icon={Clock}
        title="Same-Day Service"
        description="Available for urgent repairs"
      />
    </div>
  );
}
