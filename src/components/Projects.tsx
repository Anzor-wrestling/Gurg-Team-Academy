import { motion } from "framer-motion";
import { Trophy, ShoppingBag, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Project = {
  icon: LucideIcon;
  label: string;
  title: string;
  text: string;
  url: string | null; // null = not launched yet, card is hidden
  cta: string; // button text
  domain: string;
};

/** Other Gurg Team websites. Add the shop URL when it is ready. */
export const projects: Project[] = [
  {
    icon: Trophy,
    label: "Турниры",
    title: "Gurg Fighting Championship",
    text: "Турниры GFC в Астане: онлайн-регистрация, сетки и результаты.",
    url: "https://gfc.gurgteam.asia/",
    cta: "Перейти к турнирам",
    domain: "gfc.gurgteam.asia",
  },
  {
    icon: ShoppingBag,
    label: "Магазин",
    title: "Gurg Shop",
    text: "Экипировка для ММА в Астане: форма, перчатки, щитки, шлемы. Заказ через WhatsApp.",
    url: "https://shop.gurgteam.asia/",
    cta: "Перейти в магазин",
    domain: "shop.gurgteam.asia",
  },
];

const Projects = () => {
  const live = projects.filter((p) => p.url);
  if (live.length === 0) return null;

  return (
    <section id="projects" className="py-14 md:py-20 bg-card border-y border-border">
      <div className="container mx-auto px-5 md:px-6">
        <motion.div
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            Наши <span className="gradient-text-red">сайты</span>
          </h2>
          <p className="section-subheading mx-auto">Всё о Gurg Team - в одном месте</p>
        </motion.div>

        <div className={`grid gap-4 md:gap-6 max-w-4xl mx-auto ${live.length > 1 ? "md:grid-cols-2" : ""}`}>
          {live.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 p-6 md:p-8 bg-background border border-border hover:border-primary transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-3 font-heading uppercase tracking-wider text-sm text-primary">
                  <p.icon size={20} /> {p.label}
                </span>
                <ArrowUpRight
                  size={24}
                  className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                />
              </div>
              <div>
                <h3 className="font-heading text-2xl md:text-3xl uppercase leading-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-primary/90">{p.domain}</p>
              </div>
              <p className="text-muted-foreground">{p.text}</p>
              <span className="mt-auto inline-flex items-center justify-center h-12 px-5 bg-primary text-primary-foreground font-heading uppercase tracking-wider text-sm">
                {p.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
