import HeroSection from "../HeroSection";

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Same Day Appliance Repair Gainesville"
      subtitle="Your local, trusted source for reliable appliance repair services with 30+ years of experience. We specialize in premium brands with unparalleled expertise and same-day service."
      phoneNumber="(352) 555-0100"
      serviceAreas="Gainesville, Alachua, Newberry, High Springs, Archer, and all surrounding areas"
      stats={[
        { label: "Satisfaction Guarantee", value: "100%" },
        { label: "Same-Day Service", value: "Available" },
        { label: "Rating", value: "4.9/5" },
        { label: "Reviews", value: "500+" }
      ]}
    />
  );
}
