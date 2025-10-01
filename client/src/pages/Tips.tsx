import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb } from "lucide-react";

export default function Tips() {
  const phoneNumber = "(352) 338-3600";

  const tips = [
    {
      category: "Refrigerator",
      tips: [
        {
          title: "Keep coils clean",
          description: "Clean condenser coils every 6 months to maintain efficiency and prevent breakdowns."
        },
        {
          title: "Check door seals",
          description: "Inspect door gaskets regularly. Replace if they're cracked or not sealing properly."
        },
        {
          title: "Maintain proper temperature",
          description: "Keep refrigerator at 37-40°F and freezer at 0-5°F for optimal performance."
        },
        {
          title: "Don't overload",
          description: "Avoid blocking air vents with too many items. Allow air to circulate freely."
        }
      ]
    },
    {
      category: "Washer",
      tips: [
        {
          title: "Use the right detergent",
          description: "Use HE (High Efficiency) detergent for HE washers to prevent excess suds."
        },
        {
          title: "Don't overload",
          description: "Leave space for clothes to move freely. Overloading strains the motor and drum."
        },
        {
          title: "Clean the dispenser",
          description: "Remove and clean detergent dispensers monthly to prevent buildup."
        },
        {
          title: "Leave door open",
          description: "After washing, leave the door open to prevent mold and mildew growth."
        }
      ]
    },
    {
      category: "Dryer",
      tips: [
        {
          title: "Clean lint filter",
          description: "Clean the lint filter after every load to maintain efficiency and prevent fires."
        },
        {
          title: "Check exhaust vent",
          description: "Inspect and clean dryer vent annually to prevent lint buildup and fire hazards."
        },
        {
          title: "Don't overload",
          description: "Dry smaller loads for better results and less wear on the machine."
        },
        {
          title: "Use sensor dry",
          description: "Use auto-dry settings instead of timed dry to prevent over-drying and save energy."
        }
      ]
    },
    {
      category: "Dishwasher",
      tips: [
        {
          title: "Scrape, don't rinse",
          description: "Scrape dishes but don't pre-rinse. Modern dishwashers are designed to clean dirty dishes."
        },
        {
          title: "Load properly",
          description: "Load dishes according to manufacturer instructions for best cleaning results."
        },
        {
          title: "Use quality detergent",
          description: "Use fresh, quality detergent and rinse aid for spotless dishes."
        },
        {
          title: "Clean the filter",
          description: "Remove and clean the filter monthly to maintain washing performance."
        }
      ]
    },
    {
      category: "Oven & Range",
      tips: [
        {
          title: "Clean spills promptly",
          description: "Wipe up spills when oven cools to prevent baked-on messes and smoke."
        },
        {
          title: "Check door seal",
          description: "Inspect door gasket regularly and replace if damaged to maintain temperature."
        },
        {
          title: "Use self-clean sparingly",
          description: "Use self-clean cycle only when necessary as it can strain components."
        },
        {
          title: "Calibrate temperature",
          description: "Use an oven thermometer to verify actual temperature matches the setting."
        }
      ]
    },
    {
      category: "General Maintenance",
      tips: [
        {
          title: "Schedule professional service",
          description: "Have appliances professionally serviced annually to catch issues early."
        },
        {
          title: "Read the manual",
          description: "Keep and read owner's manuals for proper operation and maintenance guidelines."
        },
        {
          title: "Use as intended",
          description: "Follow manufacturer guidelines for capacity and usage to extend appliance life."
        },
        {
          title: "Address issues promptly",
          description: "Don't ignore unusual noises or performance issues. Small problems can become major repairs."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header phoneNumber={phoneNumber} />

      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4" data-testid="badge-tips">
              <Lightbulb className="w-3 h-3 mr-1" />
              Maintenance Tips
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-tips-title">
              Appliance Care Tips
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Proper maintenance can extend the life of your appliances and help prevent costly repairs. Follow these expert tips to keep your appliances running smoothly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="space-y-12">
            {tips.map((category, index) => (
              <div key={index}>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6" data-testid={`text-category-${category.category.toLowerCase()}`}>
                  {category.category} Maintenance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.tips.map((tip, tipIndex) => (
                    <Card key={tipIndex} className="hover-elevate transition-all duration-200" data-testid={`card-tip-${index}-${tipIndex}`}>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <Lightbulb className="w-4 h-4 text-primary" />
                          </div>
                          {tip.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{tip.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need Professional Help?
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            If you're experiencing issues with your appliances, our expert technicians are here to help. We provide same-day service throughout Gainesville and surrounding areas.
          </p>
          <p className="text-2xl font-bold text-primary">
            Call us at <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="hover:underline">{phoneNumber}</a>
          </p>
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
