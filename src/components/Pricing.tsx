import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Pricing = () => {
  const [duration, setDuration] = useState<"weekly" | "fortnightly" | "monthly">("weekly");

  const plans = {
    residential: [
      {
        name: "Basic",
        description: "Perfect for regular maintenance",
        features: ["General cleaning", "Dusting & vacuuming", "Kitchen & bathroom cleaning", "Trash removal", "Cabinet & refrigerator cleaning"],
      },
      {
        name: "Standard",
        description: "Comprehensive cleaning service",
        features: [
          "Everything in Basic",
          "Deep cleaning kitchen & bathrooms",
          "Window cleaning (interior)",
          "Appliance cleaning",
          "Detailed dusting",
        ],
        popular: true,
      },
      {
        name: "Premium",
        description: "Complete home transformation",
        features: [
          "Everything in Standard",
          "Deep cleaning all rooms",
          "Baseboards & ceiling fans",
          "Interior windows & mirrors",
          "Furniture detailed cleaning",
          "Custom requests welcome",
        ],
      },
    ],
    commercial: [
      {
        name: "Basic",
        description: "Essential office maintenance",
        features: ["Trash removal", "Floor cleaning", "Restroom sanitization", "Common area cleaning"],
      },
      {
        name: "Standard",
        description: "Professional workspace cleaning",
        features: [
          "Everything in Basic",
          "Desk & workstation cleaning",
          "Window cleaning",
          "Kitchen area deep clean",
          "Break room sanitization",
        ],
        popular: true,
      },
      {
        name: "Premium",
        description: "Executive-level cleaning",
        features: [
          "Everything in Standard",
          "Carpet deep cleaning",
          "Conference room detailing",
          "High-touch surface sanitization",
          "24/7 availability",
          "Customized cleaning schedule",
        ],
      },
    ],
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">
            Cleaning <span className="text-primary">Packages</span>
          </h2>
          <p className="text-muted-foreground text-lg">Choose the perfect plan for your needs</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          <div className="lg:w-48 flex-shrink-0">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg mb-4">Service Frequency</h3>
              <button
                onClick={() => setDuration("weekly")}
                className={`w-full px-4 py-3 rounded-lg text-left font-medium transition-all ${
                  duration === "weekly"
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_hsl(211_92%_45%/0.4)]"
                    : "bg-card/50 border border-border text-muted-foreground hover:border-primary"
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setDuration("fortnightly")}
                className={`w-full px-4 py-3 rounded-lg text-left font-medium transition-all ${
                  duration === "fortnightly"
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_hsl(211_92%_45%/0.4)]"
                    : "bg-card/50 border border-border text-muted-foreground hover:border-primary"
                }`}
              >
                Fortnightly
              </button>
              <button
                onClick={() => setDuration("monthly")}
                className={`w-full px-4 py-3 rounded-lg text-left font-medium transition-all ${
                  duration === "monthly"
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_hsl(211_92%_45%/0.4)]"
                    : "bg-card/50 border border-border text-muted-foreground hover:border-primary"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="flex-1">
            <Tabs defaultValue="residential" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2 mb-12">
                <TabsTrigger value="residential">Residential</TabsTrigger>
                <TabsTrigger value="commercial">Commercial</TabsTrigger>
              </TabsList>

              <TabsContent value="residential">
                <div className="grid md:grid-cols-3 gap-8">
                  {plans.residential.map((plan, index) => (
                    <Card
                      key={index}
                      className={`relative bg-card/50 backdrop-blur border-border hover:border-primary transition-all duration-300 animate-fade-in-up ${
                        plan.popular ? "border-primary shadow-[0_0_30px_hsl(211_92%_45%/0.3)]" : ""
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {plan.popular && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                          Most Popular
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="text-2xl">{plan.name}</CardTitle>
                        <CardDescription>{plan.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3 mb-6">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button variant="glow" className="w-full" onClick={() => scrollToSection("contact")}>
                          Get Quote Now
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="commercial">
                <div className="grid md:grid-cols-3 gap-8">
                  {plans.commercial.map((plan, index) => (
                    <Card
                      key={index}
                      className={`relative bg-card/50 backdrop-blur border-border hover:border-primary transition-all duration-300 animate-fade-in-up ${
                        plan.popular ? "border-primary shadow-[0_0_30px_hsl(211_92%_45%/0.3)]" : ""
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {plan.popular && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                          Most Popular
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="text-2xl">{plan.name}</CardTitle>
                        <CardDescription>{plan.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3 mb-6">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button variant="glow" className="w-full" onClick={() => scrollToSection("contact")}>
                          Get Quote Now
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
