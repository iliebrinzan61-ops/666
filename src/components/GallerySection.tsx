import { useState, useEffect, useRef } from "react";

import img1 from "@/assets/ksk-kitchen.jpg";
import img2 from "@/assets/ksk-bathroom.jpg";
import img3 from "@/assets/ksk-furniture.webp";
import img4 from "@/assets/ksk-appliances.webp";
import img5 from "@/assets/ksk-doors.jpg";
import img6 from "@/assets/ksk-atv.jpg";
import img7 from "@/assets/ksk-electrical.webp";
import img8 from "@/assets/ksk-exterior.jpg";

const images = [
  { src: img1, alt: "Bucătărie modernă KSK" },
  { src: img2, alt: "Sanitare KSK" },
  { src: img3, alt: "Mobilier KSK" },
  { src: img4, alt: "Electrocasnice KSK" },
  { src: img5, alt: "Uși KSK" },
  { src: img6, alt: "ATV-uri KSK" },
  { src: img7, alt: "Produse electrice KSK" },
  { src: img8, alt: "Exterior KSK" },
];

const GallerySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="galerie" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Galerie</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">Magazinul nostru</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative group rounded-xl overflow-hidden cursor-pointer aspect-square transition-all duration-700 ${
                visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => setSelected(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity font-medium text-sm">
                  Mărește
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <img
            src={images[selected].src}
            alt={images[selected].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
