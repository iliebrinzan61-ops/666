import { useState } from "react";
import { MapPin, Phone, Clock, Send } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Contact</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">Contactează-ne</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info + Map */}
          <div>
            <div className="space-y-6 mb-8">
              {[
                { icon: MapPin, label: "Adresă", value: "Str. Chiril Botnari 5, Hîncești" },
                { icon: Phone, label: "Telefon", value: "0269 80 008" },
                { icon: Clock, label: "Program", value: "Luni – Sâmbătă, 08:00 – 18:00" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                    <div className="text-foreground font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden h-64 lg:h-80">
              <iframe
                title="KSK-Grup locație"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2735.5!2d28.585!3d46.831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sH%C3%AEnce%C8%99ti%2C+Moldova!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-xl p-8">
            <h3 className="font-heading text-xl font-bold mb-6 text-foreground">Trimite un mesaj</h3>
            {submitted ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-primary" />
                </div>
                <p className="text-foreground font-semibold text-lg">Mesaj trimis!</p>
                <p className="text-muted-foreground text-sm mt-1">Vă vom contacta în cel mai scurt timp.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm text-muted-foreground block mb-1.5">Nume</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-secondary rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                    placeholder="Numele dvs."
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-1.5">Telefon</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-secondary rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                    placeholder="+373 ..."
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-1.5">Mesaj</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-secondary rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                    placeholder="Cum vă putem ajuta?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-semibold hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Trimite mesajul
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
