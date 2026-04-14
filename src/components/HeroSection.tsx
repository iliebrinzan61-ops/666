import heroImg from "@/assets/ksk-warehouse.webp";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="KSK-Grup magazin" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
      </div>

      <div className="relative z-10 container mx-auto text-center px-4 py-32">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 animate-fade-up">
          <span className="text-sm font-medium text-primary">Hîncești, Moldova</span>
        </div>

        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up-delay-1">
          Totul pentru construcții
          <br />
          și casă —{" "}
          <span className="text-gradient">rapid și sigur</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up-delay-2">
          Materiale, mobilă, electrocasnice și soluții electrice într-un singur loc
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up-delay-3">
          <a
            href="#categorii"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:brightness-110 transition-all hover-lift"
          >
            Vezi produsele
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center glass-card text-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary transition-all hover-lift"
          >
            Contactează-ne
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
