import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Star, Truck } from "lucide-react";
import exteriorImg from "@/assets/ksk-exterior.jpg";

const stats = [
  { icon: Star, value: "4.4★", label: "Rating" },
  { icon: ShieldCheck, value: "800+", label: "Recenzii" },
  { icon: Truck, value: "Livrare", label: "Rapidă" },
];

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="despre" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden">
              <img src={exteriorImg} alt="KSK-Grup exterior" className="w-full h-80 md:h-[450px] object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-6 -right-4 md:-right-6 glass-card rounded-xl p-5 flex gap-6">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <s.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <div className="font-heading font-bold text-lg text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Despre noi</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6">
              KSK-Grup Company
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              KSK-Grup Company este un magazin de încredere din Hîncești care oferă o gamă largă de produse pentru construcții și amenajări interioare. Ne remarcăm prin calitate, diversitate și servicii rapide.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              De la materiale de construcții și mobilier, până la electrocasnice și soluții electrice — oferim tot ce aveți nevoie pentru casa perfectă, într-un singur loc.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
