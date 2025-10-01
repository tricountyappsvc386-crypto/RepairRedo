import ServiceCard from "../ServiceCard";
import { Refrigerator } from "lucide-react";

export default function ServiceCardExample() {
  return (
    <div className="p-6 max-w-md">
      <ServiceCard
        icon={Refrigerator}
        title="Refrigerator Repair Gainesville"
        description="Expert refrigerator repair service in Gainesville, FL. Your trusted local fridge repairman for all major brands. Same-day refrigerator repair near you."
        brands={["Sub-Zero", "KitchenAid", "GE", "LG", "Whirlpool", "Samsung"]}
        isPremium={true}
      />
    </div>
  );
}
