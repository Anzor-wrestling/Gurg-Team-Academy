import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const links = [
  { href: "#about", label: "Тренер" },
  { href: "#team", label: "Чемпионы" },
  { href: "#gallery", label: "Тренировки" },
  { href: "#schedule", label: "Расписание" },
  { href: "#contacts", label: "Контакты" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl h-16 md:h-20 px-5 md:px-8 flex items-center justify-between gap-6">
        <a href="#hero" className="font-display text-xl md:text-2xl tracking-wide">
          GURG <span className={scrolled ? "text-primary" : "text-background"}>TEAM</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Разделы">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-heading uppercase tracking-[0.15em] text-sm text-foreground hover:opacity-70 transition-opacity"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/77009000498"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в WhatsApp"
          className={`h-11 px-4 ${scrolled ? "bg-primary" : "bg-background"} text-primary-foreground font-heading uppercase tracking-[0.12em] text-sm flex items-center gap-2 hover:opacity-90 transition-colors`}
        >
          <FaWhatsapp size={18} />
          <span className="hidden sm:inline">Записаться</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
