import { Home, Building2, Sparkles, TruckIcon, Star, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Cleaning",
      description: "Tailored cleaning for homes, apartments, and condos.",
    },
    {
      icon: Building2,
      title: "Commercial Cleaning",
      description: "Expert solutions for offices, retail, and business spaces.",
    },
    {
      icon: Sparkles,
      title: "Deep Cleaning",
      description: "Thorough and detailed cleaning from top to bottom.",
    },
    {
      icon: TruckIcon,
      title: "Moving Cleaning",
      description: "Move-in or move-out cleaning to refresh your space.",
    },
    {
      icon: Star,
      title: "Cabinet & Refrigerator Cleaning",
      description: "Specialized cleaning of cabinets (inside and out) and refrigerators.",
    },
    {
      icon: CalendarDays,
      title: "Housekeeping Services",
      description: "Regular upkeep with flexible scheduling: weekly, fortnightly, or monthly.",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-card to-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">
            Our Professional <span className="text-primary">Cleaning Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive cleaning solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur border-border hover:border-primary transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_hsl(211_92%_45%/0.3)] animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <service.icon className="w-12 h-12 text-primary mb-4" />
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="glow" size="lg" onClick={() => scrollToSection("pricing")}>
            View Pricing & Packages
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
