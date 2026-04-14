import { useEffect, useRef, useState } from "react";
import imgConstruction from "@/assets/ksk-electrical.webp";
import imgFurniture from "@/assets/ksk-furniture.webp";
import imgAppliances from "@/assets/ksk-appliances.webp";
import imgDoors from "@/assets/ksk-doors.jpg";
import imgKitchen from "@/assets/ksk-kitchen.jpg";
import imgBathroom from "@/assets/ksk-bathroom.jpg";

const categories = [
  { title: "Materiale de construcții", image: imgConstruction },
  { title: "Mobilă", image: imgFurniture },
  { title: "Electrocasnice", image: imgAppliances },
  { title: "Uși și ferestre", image: imgDoors },
  { title: "Bucătării", image: imgKitchen },
  { title: "Sanitare", image: imgBathroom },
];

const CategoriesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="categorii" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Produse</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">
            Categorii principale
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className={`group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {cat.title}
                </h3>
                <div className="h-0.5 w-0 group-hover:w-16 bg-primary transition-all duration-300 mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
