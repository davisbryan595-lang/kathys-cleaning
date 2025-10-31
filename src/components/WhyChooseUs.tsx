import { CheckCircle2, Users, MessageSquare, Leaf } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: CheckCircle2,
      title: "Detailed and Professional Cleaning",
      description: "Meticulous attention to every corner",
    },
    {
      icon: Users,
      title: "Trusted by Homeowners & Businesses",
      description: "Proven track record of excellence",
    },
    {
      icon: MessageSquare,
      title: "Personalized Service and Communication",
      description: "We listen to your specific needs",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Cleaning Products",
      description: "Safe for your family and the environment",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">
            Why Choose <span className="text-primary">Us?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card/30 backdrop-blur border border-border hover:border-primary transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <reason.icon className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
