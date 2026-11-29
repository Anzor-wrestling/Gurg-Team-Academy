import { motion } from "framer-motion";
import student1 from "@/assets/student-1.webp";
import student2 from "@/assets/student-2.webp";
import student3 from "@/assets/student-3.webp";
import student4 from "@/assets/student-4.webp";

const students = [
  {
    image: student3,
    name: "Акберген Абильмансур",
    level: "Чемпион мира по Arashi MMA 2026 • Действующий чемпион международного турнира AIGA по грэпплингу",
  },
  {
    image: student1,
    name: "Невядомский Владиник",
    level: "Чемпион Казахстана и мира по MMA и грэпплингу • МС по MMA и грэпплингу",
  },
  {
    image: student2,
    name: "Куркаев Салават",
    level: "Чемпион Кубка Казахстана по Arashi MMA • КМС • Многократный чемпион турниров по MMA и грэпплингу",
  },
  {
    image: student4,
    name: "Каримбаев Бахтиер",
    level: "Чемпион мира по панкратиону • Чемпион KZ по BJJ • Чемпион AIGA • Призёр ЧРК (Arashi MMA, UWW Grappling)",
  },
];

const Team = () => {
  return (
    <section id="team" className="bg-card border-y border-border">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-24">
        <div className="section-head">
          <h2 className="section-title">
            Наши <span className="text-primary">чемпионы</span>
          </h2>
          <span className="section-num">03</span>
        </div>

        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {students.map((s, i) => (
            <motion.article
              key={s.name}
              className="shrink-0 snap-start w-[76%] sm:w-[48%] md:w-auto bg-background border border-border flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute left-0 top-4 bg-primary px-3 py-1 font-heading font-bold text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <h3 className="font-heading text-xl leading-tight">{s.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground normal-case">{s.level}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground md:hidden">Листайте →</p>
      </div>
    </section>
  );
};

export default Team;
