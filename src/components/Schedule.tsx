import { motion } from "framer-motion";
import { useState } from "react";

const branches = [
  {
    id: "kenesary",
    name: "Кенесары",
    address: "г. Астана, ул. Кенесары, д. 47",
    // Яндекс. Виджет (iframe). Если у второго филиала другая карта — вставь сюда его um=constructor...
    mapUrl:"https://yandex.ru/map-widget/v1/?um=constructor%3A43d6269b8d3ae2ea8c22209f26bc347784def1822eaedd91001de0a8e68dbc10&source=constructor",
    schedule: [
      { day: "Вт, Чт, Сб", time: "09:30 - 11:00", group: "Дети", age: "10-12 лет" },
      { day: "Вт, Чт, Сб", time: "17:30 - 19:00", group: "Подростки", age: "12-14 лет" },
      { day: "Вт, Чт, Сб", time: "19:00 - 20:00", group: "Дети", age: "5-10 лет" },
      { day: "Вт, Чт, Сб", time: "20:00 - 21:30", group: "Подростки/Взрослые", age: "15+" },
    ],
  },
  {
    id: "kosshygululy",
    name: "Косшыгулулы",
    address: "г. Астана, ул. Косшыгулулы, д. 11/3",
    // ВАЖНО: поставь реальный constructor для этого филиала (сейчас стоит тот же, как заглушка)
    mapUrl:
      "https://yandex.ru/map-widget/v1/?um=constructor%3Aea6e602ed24d52ef63ee442db357ca4224d31692720dac113151341f7505ba7f&source=constructor",
    schedule: [
      { day: "Пн, Ср, Пт", time: "09:30 - 11:00", group: "Дети", age: "10-14 лет" },
      { day: "Пн, Ср, Пт", time: "19:00 - 20:00", group: "Дети", age: "4-10 лет" },
      { day: "Пн, Ср, Пт", time: "20:00 - 21:30", group: "Подростки/Взрослые", age: "15+" },
    ],
  },
];

export type Branch = (typeof branches)[0];
export const getBranches = () => branches;

interface ScheduleProps {
  selectedBranch?: string;
  onBranchChange?: (branchId: string) => void;
}

const Schedule = ({ selectedBranch, onBranchChange }: ScheduleProps) => {
  const [internalBranch, setInternalBranch] = useState(branches[0].id);
  const activeId = selectedBranch ?? internalBranch;
  const setActive = onBranchChange ?? setInternalBranch;
  const active = branches.find((b) => b.id === activeId) ?? branches[0];

  return (
    <section id="schedule" className="paper">
      <div className="mx-auto max-w-5xl px-5 md:px-8 py-14 md:py-24">
        <div className="flex items-end justify-between gap-4 border-b border-[hsl(var(--ink))]/20 pb-3 mb-8">
          <h2 className="section-title">Расписание</h2>
          <span className="section-num">04</span>
        </div>

        <div role="group" aria-label="Филиал" className="grid grid-cols-2 gap-2 mb-6 md:max-w-md">
          {branches.map((b) => (
            <button
              key={b.id}
              onClick={() => setActive(b.id)}
              aria-pressed={activeId === b.id}
              className={`h-12 border-[1.5px] border-[hsl(var(--ink))] font-heading uppercase tracking-[0.1em] text-sm transition-colors ${
                activeId === b.id ? "bg-[hsl(var(--ink))] text-[hsl(var(--paper))]" : "bg-transparent hover:bg-[hsl(var(--ink))]/5"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <p className="text-sm mb-4 text-[hsl(var(--ink))]/70">{active.address}</p>

        <motion.div
          key={active.id}
          className="bg-white border-[1.5px] border-[hsl(var(--ink))]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="hidden md:grid grid-cols-4 gap-4 px-5 py-3 text-xs uppercase tracking-[0.2em] text-[hsl(var(--ink))]/60 border-b-2 border-dashed border-[hsl(var(--ink))]/20">
            <span>Дни</span>
            <span>Время</span>
            <span>Группа</span>
            <span>Возраст</span>
          </div>
          {active.schedule.map((row, i) => (
            <div
              key={i}
              className="px-4 md:px-5 py-4 flex items-center justify-between gap-4 md:grid md:grid-cols-4 border-b-2 border-dashed border-[hsl(var(--ink))]/20 last:border-b-0"
            >
              <div className="flex flex-col md:contents">
                <span className="font-heading font-bold text-xl md:order-2">{row.time.replace(" - ", "–")}</span>
                <span className="text-xs md:text-base text-[hsl(var(--ink))]/60 md:text-[hsl(var(--ink))] md:order-1">{row.day}</span>
              </div>
              <div className="flex flex-col items-end md:items-start md:contents">
                <span className="text-sm md:text-base font-semibold md:order-3">{row.group.replace("/", " и ")}</span>
                <span className="text-xs md:text-base font-semibold text-primary md:order-4">{row.age}</span>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-6 overflow-hidden border-[1.5px] border-[hsl(var(--ink))]">
          <iframe
            src={active.mapUrl}
            title={`Карта: ${active.address}`}
            width="100%"
            height="320"
            loading="lazy"
            style={{ border: 0, display: "block" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Schedule;
