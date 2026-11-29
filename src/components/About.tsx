import { motion } from "framer-motion";
import coachSuit from "@/assets/coach-2.webp";
import coachProfile from "@/assets/coach-profile.webp";
import worldTeam from "@/assets/world-team.webp";
import worldPoster from "@/assets/world-poster.webp";
import medalsCutout from "@/assets/coach-medals-cutout.webp";

const facts = [
  { label: "Стаж", value: "11+ лет", big: true },
  { label: "Пояс", value: "Чёрный", big: true },
  { label: "Титул", value: "Чемпион мира 2026", gold: true, wide: true },
  {
    label: "Федерация",
    value: "Президент Федерации ARASHI MMA по Центральной Азии · Исполнительный член Международной федерации ARASHI-MMA",
    wide: true,
  },
  {
    label: "Звания",
    value: "Мастер спорта по вольной борьбе · КМС по самбо · Тренер международного уровня · Выпускник олимпийского резерва",
    wide: true,
  },
];

const photos = [
  { src: coachSuit, alt: "Анзор Раджабов — главный тренер Gurg Team", pos: "object-top" },
  { src: coachProfile, alt: "Анзор Раджабов, портрет", pos: "object-top" },
  { src: worldTeam, alt: "Тренер и ученики Gurg Team на 3rd World Arashi MMA Championship 2026", pos: "object-center" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

const About = () => {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-14 md:pt-24">
        <div className="section-head">
          <h2 className="section-title">Тренер</h2>
          <span className="section-num">01</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Photos: suit / profile / together — swipe on phones */}
          <motion.div {...fadeUp}>
            <div className="flex lg:grid lg:grid-cols-2 gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0">
              {photos.map((p, i) => (
                <img
                  key={p.alt}
                  src={p.src}
                  alt={p.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`shrink-0 snap-start w-[82%] sm:w-[60%] lg:w-full h-[440px] lg:h-[420px] object-cover ${p.pos} ${
                    i === 0 ? "lg:col-span-2 lg:h-[520px]" : ""
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground lg:hidden">Листайте фото →</p>
          </motion.div>

          {/* Name + facts */}
          <motion.div {...fadeUp} className="flex flex-col gap-6">
            <div>
              <p className="eyebrow mb-2">Основатель Gurg Team Academy</p>
              <h3 className="font-display font-normal normal-case text-3xl md:text-5xl leading-tight">
                Раджабов Анзор Имомалиевич
              </h3>
            </div>

            <dl className="grid grid-cols-2 border-t border-border">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className={`py-4 border-b border-border ${f.wide ? "col-span-2" : "odd:pr-4 even:pl-4 odd:border-r"}`}
                >
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{f.label}</dt>
                  <dd
                    className={`mt-1 ${
                      f.big
                        ? "font-heading font-bold uppercase text-3xl md:text-4xl"
                        : f.gold
                          ? "font-heading font-bold uppercase text-2xl md:text-3xl text-secondary"
                          : "text-base leading-relaxed"
                    }`}
                  >
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                <strong className="text-foreground">Дисциплина и характер</strong> — основа моей философии. Я не просто
                обучаю технике, я формирую личность, способную преодолевать любые трудности.
              </p>
              <p>
                <strong className="text-foreground">Безопасность</strong> — приоритет на каждой тренировке. Современное
                оборудование, индивидуальный подход, контроль нагрузки.
              </p>
              <p>
                <strong className="text-foreground">Результаты учеников</strong>: больше 20 чемпионов мира, Азии, Европы,
                мастера спорта, сотни детей и взрослых, открывших для себя силу единоборств.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* World Championship 2026 */}
      <div className="mt-14 md:mt-24 paper">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div {...fadeUp} className="relative h-[460px] md:h-[560px] bg-background overflow-hidden">
            <span
              aria-hidden="true"
              className="absolute left-3 top-2 font-display text-[96px] md:text-[150px] leading-[0.9] text-white/[0.07] select-none"
            >
              COACH
            </span>
            <img
              src={medalsCutout}
              alt="Анзор Раджабов с медалями чемпионата мира 2026"
              loading="lazy"
              className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[88%] w-auto max-w-none"
            />
            <div className="absolute right-4 top-4 rotate-6 border-[3px] border-primary text-primary px-3 py-2 text-center font-heading font-bold uppercase leading-none">
              <span className="block text-[11px] tracking-[0.2em]">Чемпион</span>
              <span className="block text-2xl">2026</span>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="flex flex-col gap-5">
            <p className="font-heading text-xs md:text-sm uppercase tracking-[0.25em] text-primary">
              3rd World Arashi MMA Championship
            </p>
            <h3 className="font-heading font-bold uppercase text-[44px] md:text-7xl leading-[0.95]">
              Чемпионат
              <br />
              мира 2026
            </h3>
            <p className="text-base md:text-lg leading-relaxed text-[hsl(var(--ink))]/75">
              Тренер и ученики Gurg Team Academy привезли медали чемпионата мира.
            </p>
            <img
              src={worldPoster}
              alt="Постер: Анзор Раджабов — World Champion Arashi MMA 2026"
              loading="lazy"
              className="w-full max-w-md bg-black object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
