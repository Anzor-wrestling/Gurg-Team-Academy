import { motion } from "framer-motion";
import training1 from "@/assets/training-1.webp";
import training2 from "@/assets/training-2.webp";
import training3 from "@/assets/training-3.webp";
import training4 from "@/assets/training-4.webp";
import training5 from "@/assets/training-5.webp";
import training6 from "@/assets/training-6.webp";

const images = [training1, training2, training3, training4, training5, training6];

const Gallery = () => {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-24">
      <div className="section-head">
        <h2 className="section-title">Тренировки</h2>
        <span className="section-num">02</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
        {images.map((src, i) => (
          <motion.div
            key={src}
            className={`overflow-hidden bg-card ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
          >
            <img
              src={src}
              alt={`Тренировка в Gurg Team Academy, фото ${i + 1}`}
              loading="lazy"
              decoding="async"
              className={`w-full object-cover hover:scale-[1.03] transition-transform duration-500 ${
                i === 0 ? "h-44 md:h-full" : "h-44 md:h-72"
              }`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
