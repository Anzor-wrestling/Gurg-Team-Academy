import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getBranches } from "./Schedule";

interface ContactsProps {
  selectedBranch?: string;
  onBranchChange?: (branchId: string) => void;
}

const WA = "https://wa.me/77009000498?text=Здравствуйте!%20Хочу%20записаться%20на%20пробную%20тренировку.";

const Contacts = (_props: ContactsProps) => {
  const branches = getBranches();

  return (
    <section id="contacts" className="paper border-t-[1.5px] border-[hsl(var(--ink))]">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-end">
        <motion.h2
          className="font-heading font-bold uppercase leading-[0.92] text-[42px] sm:text-7xl lg:text-[80px] min-w-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Приходи
          <br />
          на <span className="text-primary">пробную</span>
          <br />
          тренировку
        </motion.h2>

        <div className="flex flex-col gap-4 min-w-0">
          <p className="text-base md:text-lg leading-relaxed text-[hsl(var(--ink))]/75">
            Напишите в WhatsApp — подберём группу по возрасту и уровню. Дети с 4 лет, подростки и взрослые.
          </p>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-[hsl(var(--ink))] hover:bg-black"
          >
            <FaWhatsapp size={20} /> Написать в WhatsApp
          </a>
          <div className="grid grid-cols-2 gap-2">
            <a href="tel:+77009000498" className="btn-outline px-2 text-[13px] sm:text-[15px]">
              +7 700 900-04-98
            </a>
            <a href="tel:+77073843775" className="btn-outline px-2 text-[13px] sm:text-[15px]">
              +7 707 384-37-75
            </a>
          </div>

          <dl className="mt-2 border-t border-[hsl(var(--ink))]/20 text-sm md:text-base">
            {branches.map((b) => (
              <div key={b.id} className="flex justify-between gap-4 py-3 border-b border-[hsl(var(--ink))]/20">
                <dt className="font-heading uppercase tracking-[0.1em]">{b.name}</dt>
                <dd className="text-right text-[hsl(var(--ink))]/75">{b.address.replace("г. Астана, ", "")}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-3 border-b border-[hsl(var(--ink))]/20">
              <dt className="font-heading uppercase tracking-[0.1em]">Время работы</dt>
              <dd className="text-right text-[hsl(var(--ink))]/75">Пн–Сб: 09:30–21:30</dd>
            </div>
          </dl>

          <a
            href="https://www.instagram.com/anzor_coach_kz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-heading uppercase tracking-[0.12em] text-sm hover:text-primary transition-colors"
          >
            <Instagram size={18} /> @anzor_coach_kz
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
