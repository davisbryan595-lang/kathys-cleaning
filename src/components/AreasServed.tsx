import { MapPin } from "lucide-react";

const AreasServed = () => {
  const areas = [
    "Los Ángeles",
    "Encino",
    "Beverly Hills",
    "Santa Mónica",
    "Palisades",
    "Valle San Fernando",
    "Santa Clarita",
    "Sylmar",
    "Burbank",
    "Glendale",
    "Palos Verdes",
    "Van Nuys",
    "Woodland Hills",
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-card to-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">
            Areas We <span className="text-primary">Serve</span>
          </h2>
          <p className="text-muted-foreground text-lg">Proudly serving Los Angeles and surrounding communities</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="relative rounded-lg overflow-hidden mb-8 animate-fade-in"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=2070')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "400px",
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPin className="text-primary w-20 h-20 animate-glow-pulse" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {areas.map((area, index) => (
              <div
                key={index}
                className="bg-card/50 backdrop-blur border border-border rounded-lg p-4 text-center hover:border-primary transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <MapPin className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="text-foreground font-medium">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AreasServed;
