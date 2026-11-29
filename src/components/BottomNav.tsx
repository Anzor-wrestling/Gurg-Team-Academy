import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

const WA = "https://wa.me/77009000498?text=Здравствуйте!%20Хочу%20записаться%20на%20пробную%20тренировку.";

/** Phone-only action bar: call + sign up. Appears after the first screen. */
const BottomNav = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Быстрые действия"
      className={`md:hidden fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_2fr] bg-background border-t border-border transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href="tel:+77009000498"
        className="h-16 flex items-center justify-center gap-2 font-heading uppercase tracking-[0.12em] text-sm"
      >
        <Phone size={18} /> Позвонить
      </a>
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        className="h-16 flex items-center justify-center bg-primary text-primary-foreground font-heading font-semibold uppercase tracking-[0.1em] text-sm"
      >
        Записаться на пробную →
      </a>
    </nav>
  );
};

export default BottomNav;
