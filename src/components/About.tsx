const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className="rounded-lg overflow-hidden shadow-2xl animate-fade-in"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2070')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "500px",
            }}
          />
          <div className="animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-6">
              About <span className="text-primary">Katherine's Cleaning Services</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We believe that cleanliness transforms spaces and lives. With a keen eye for detail and commitment to
              excellence, our team delivers reliable residential and commercial cleaning services across Los Angeles.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We specialize in comprehensive cleaning including cabinets (inside and out) and refrigerators, with flexible scheduling to match your lifestyle.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose the cleaning frequency that works best for you — weekly, fortnightly, or monthly services. Whether it's your home, office, or building, we bring precision, professionalism, and care — every time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
