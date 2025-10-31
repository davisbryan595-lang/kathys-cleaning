import { useState } from "react";
import { X } from "lucide-react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070",
    "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2070",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2070",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070",
    "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=2070",
  ];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-secondary to-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-primary">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg">Deep cleaning results — Before & After</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg cursor-pointer group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`Cleaning result ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-4 right-4 text-white" onClick={() => setSelectedImage(null)}>
            <X size={32} />
          </button>
          <img src={selectedImage} alt="Full size" className="max-w-full max-h-full rounded-lg" />
        </div>
      )}
    </section>
  );
};

export default Gallery;
