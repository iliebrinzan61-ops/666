import { useEffect, useRef, useState } from "react";
import { Truck, Wrench, MessageCircle, Clock } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Livrare în aceeași zi",
    desc: "Comandă astăzi și primește produsele rapid, direct la tine acasă sau pe șantier.",
  },
  {
    icon: Wrench,
    title: "Servicii de asamblare",
    desc: "Echipa noastră profesionistă asamblează mobilierul și instalează echipamentele.",
  },
  {
    icon: MessageCircle,
    title: "Consultanță specializată",
    desc: "Specialiștii noștri te ajută să alegi cele mai potrivite produse pentru proiectul tău.",
  },
  {
    icon: Clock,
    title: "Program extins",
    desc: "Suntem deschizi de luni până sâmbătă, 08:00 – 18:00, pentru confortul tău.",
  },
];

const ServicesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="servicii" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Servicii</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">Ce oferim</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`glass-card rounded-xl p-7 hover-lift transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
