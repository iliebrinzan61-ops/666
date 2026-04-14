import { Phone, MapPin, Clock } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="container mx-auto py-14 px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="font-heading text-2xl font-bold mb-3">
              <span className="text-gradient">KSK</span>
              <span className="text-foreground">-Grup</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Totul pentru construcții și casă — rapid și sigur. Magazinul tău de încredere din Hîncești.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold mb-4 text-foreground">Navigare</h4>
            <div className="space-y-2">
              {["Acasă", "Categorii", "Despre noi", "Servicii", "Galerie", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l === "Acasă" ? "hero" : l === "Despre noi" ? "despre" : l.toLowerCase()}`}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold mb-4 text-foreground">Contact</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex gap-2 items-center">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                Str. Chiril Botnari 5, Hîncești
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:026980008" className="hover:text-primary transition-colors">0269 80 008</a>
              </div>
              <div className="flex gap-2 items-center">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                Luni – Sâm, 08:00 – 18:00
              </div>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-heading font-bold mb-4 text-foreground">Vizitează-ne</h4>
            <p className="text-muted-foreground text-sm mb-4">Te așteptăm în magazin pentru cele mai bune oferte!</p>
            <a
              href="tel:026980008"
              className="inline-flex bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold hover:brightness-110 transition-all"
            >
              Sună acum
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()} KSK-Grup Company. Toate drepturile rezervate.
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
