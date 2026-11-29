import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 11, label: "лет опыта", suffix: "+" },
  { value: 1000, label: "учеников", suffix: "+" },
  { value: 3000, label: "медалей", suffix: "+" },
  { value: 480, label: "турниров", suffix: "+" },
];

const Counter = ({ value, suffix, start }: { value: number; suffix: string; start: boolean }) => {
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (!start) return;
    setCount(0);
    const steps = 50;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setCount(step >= steps ? value : Math.floor((value * step) / steps));
      if (step >= steps) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const Achievements = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" ref={ref} className="bg-primary text-primary-foreground">
      <h2 className="sr-only">Достижения</h2>
      <div className="mx-auto max-w-7xl md:px-8 grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-5 md:px-8 py-7 md:py-12 border-white/30 ${i % 2 === 0 ? "border-r" : ""} ${
              i < 2 ? "border-b lg:border-b-0" : ""
            } ${i === 1 ? "lg:border-r" : ""}`}
          >
            <div className="font-heading font-bold text-[44px] md:text-7xl leading-none">
              <Counter value={s.value} suffix={s.suffix} start={inView} />
            </div>
            <div className="mt-2 text-sm md:text-base">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
