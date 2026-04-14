import { Star } from "lucide-react";

const reviews = [
  { name: "Ion Munteanu", text: "Magazin excelent! Am găsit tot ce aveam nevoie pentru renovarea casei. Personalul e foarte amabil și prețurile sunt corecte.", rating: 5 },
  { name: "Svetlana Popov", text: "Am cumpărat o bucătărie completă de la KSK. Calitatea e deosebită, iar livrarea a fost foarte rapidă. Recomand cu încredere!", rating: 5 },
  { name: "Andrei Cojocaru", text: "Cel mai bun magazin de construcții din Hîncești. Varietate mare de produse și consultanță profesionistă.", rating: 4 },
  { name: "Maria Rusu", text: "Am renovat baia complet cu produse de aici. Totul a fost de calitate superioară. Mulțumesc echipei KSK!", rating: 5 },
  { name: "Николай Петров", text: "Отличный магазин! Большой выбор строительных материалов и бытовой техники. Всё в одном месте.", rating: 5 },
  { name: "Elena Bivol", text: "Servicii excelente de asamblare mobilier. Echipa a fost punctuală și profesionistă.", rating: 4 },
];

const ReviewsSection = () => {
  return (
    <section id="recenzii" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Recenzii</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mt-2">Ce spun clienții</h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} className="w-5 h-5 fill-primary text-primary" />
              ))}
              <Star className="w-5 h-5 fill-primary/40 text-primary" />
            </div>
            <span className="text-foreground font-bold">4.4</span>
            <span className="text-muted-foreground text-sm">din peste 800 recenzii</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="glass-card rounded-xl p-6 hover-lift">
              <div className="flex mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                  {r.name[0]}
                </div>
                <span className="text-foreground font-medium text-sm">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
