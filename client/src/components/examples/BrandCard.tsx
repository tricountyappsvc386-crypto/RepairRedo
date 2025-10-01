import BrandCard from "../BrandCard";

export default function BrandCardExample() {
  return (
    <div className="p-6 max-w-md">
      <BrandCard
        name="Sub-Zero"
        tagline="The Kitchen That Inspires"
        description="Pioneering dual refrigeration technology with advanced air purification systems. Factory-certified technicians ensure optimal performance for your 20+ year investment."
        specialties={[
          "Built-in Refrigeration",
          "Wine Storage",
          "Ice Makers",
          "Freezer Columns"
        ]}
        warranty="2-Year Full Warranty + Extended Service"
        isPremium={true}
      />
    </div>
  );
}
