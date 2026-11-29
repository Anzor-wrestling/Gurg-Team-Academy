import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import coachCutout from "@/assets/coach-cutout.webp";

const WA = "https://wa.me/77009000498?text=Здравствуйте!%20Хочу%20записаться%20на%20пробную%20тренировку.";

const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Poster */}
      <div className="relative bg-primary pt-16 md:pt-20">
        {/* Film grain */}
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full opacity-[0.16] mix-blend-multiply pointer-events-none">
          <filter id="hero-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-grain)" />
        </svg>

        <div className="relative mx-auto max-w-7xl h-[540px] sm:h-[640px] md:h-[760px]">
          {/* Giant wordmark behind the coach */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 top-6 md:top-4 text-center font-display text-background leading-[0.92] text-[29vw] md:text-[200px] lg:text-[240px] select-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            GURG
            <br />
            TEAM
          </motion.div>

          <motion.img
            src={coachCutout}
            alt="Анзор Раджабов — главный тренер Gurg Team"
            className="absolute left-1/2 bottom-0 h-[66%] sm:h-[72%] md:h-[80%] w-auto max-w-none grayscale contrast-[1.15]"
            style={{ x: "-50%" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          />

          {/* Champion stamp */}
          <motion.svg
            role="img"
            aria-label="Чемпион мира 2026"
            viewBox="0 0 132 132"
            className="absolute right-3 md:right-10 top-[44%] md:top-[30%] w-28 md:w-40"
            style={{ rotate: -12 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <circle cx="66" cy="66" r="62" fill="hsl(var(--background))" />
            <circle cx="66" cy="66" r="52" fill="none" stroke="hsl(var(--secondary))" strokeWidth="1.5" />
            <path id="stamp-arc" d="M66 66 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" fill="none" />
            <text fontFamily="Oswald, sans-serif" fontSize="12" letterSpacing="3" fill="hsl(var(--secondary))">
              <textPath href="#stamp-arc">ЧЕМПИОН МИРА · WORLD CHAMPION ·</textPath>
            </text>
            <text x="66" y="77" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="32" fill="#fff">
              2026
            </text>
          </motion.svg>
        </div>

        {/* Name band */}
        <div className="relative -mt-16 md:-mt-20 pb-6">
          <div className="-mx-6 bg-background -rotate-3 md:-rotate-2 py-4 md:py-6 text-center">
            <p className="font-heading text-[11px] md:text-sm tracking-[0.35em] text-secondary">
              MIXED MARTIAL ARTS · GRAPPLING
            </p>
            <h1 className="font-display font-normal normal-case text-[34px] sm:text-5xl md:text-7xl leading-none mt-1">
              <span className="sr-only">Gurg Team — </span>ANZOR RADZHABOV
            </h1>
          </div>
        </div>
      </div>

      {/* Intro */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-20 grid md:grid-cols-[1.2fr_1fr] gap-8 md:gap-16 items-end">
        <motion.p
          className="font-heading font-bold uppercase leading-[0.95] text-[52px] sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Это не кружок.
          <br />
          Это <span className="text-primary">школа</span>
          <br />
          характера.
        </motion.p>

        <div className="flex flex-col gap-5">
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            ММА и грэпплинг в Астане для детей с 4 лет, подростков и взрослых. Два зала — на Кенесары и на Косшыгулулы.
          </p>
          <div className="flex gap-3">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-light flex-1 md:flex-none text-[13px] sm:text-[15px] px-4 sm:px-6">
              Записаться на пробную тренировку <span aria-hidden="true" className="text-lg">→</span>
            </a>
            <a
              href="https://www.instagram.com/anzor_coach_kz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram тренера"
              className="w-14 h-14 shrink-0 border border-border flex items-center justify-center hover:border-foreground transition-colors"
            >
              <Instagram size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
