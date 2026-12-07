import React from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Regalos() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E8DFD0] px-5 py-16 sm:px-8 md:py-24">

      {/* CONTENEDOR PRINCIPAL */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto flex w-full max-w-4xl flex-col items-center border border-[#B59A60] px-7 py-14 text-center sm:px-12 md:py-20"
      >

        {/* MARCO INTERIOR */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-[#B59A60]/60"
        />

        {/* ESQUINAS DECORATIVAS */}
        <span className="absolute left-2 top-2 h-6 w-6 border-l-2 border-t-2 border-[#B59A60]" />

        <span className="absolute right-2 top-2 h-6 w-6 border-r-2 border-t-2 border-[#B59A60]" />

        <span className="absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-[#B59A60]" />

        <span className="absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-[#B59A60]" />

        {/* ICONO DE REGALO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex h-20 w-20 items-center justify-center rounded-full border border-[#B59A60] bg-[#F5F2EB] sm:h-24 sm:w-24"
        >
          <Gift
            size={36}
            strokeWidth={1.2}
            className="text-[#B59A60]"
          />
        </motion.div>

        {/* DIVISOR SUPERIOR */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#B59A60] sm:w-20" />

          <span className="h-2 w-2 rotate-45 border border-[#B59A60]" />

          <span className="h-px w-12 bg-[#B59A60] sm:w-20" />
        </div>

        {/* FRASE PRINCIPAL */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="
            relative
            mx-auto
            mt-8
            max-w-2xl
            font-serif
            text-[2rem]
            font-normal
            italic
            leading-snug
            text-[#142B49]
            sm:text-4xl
            md:text-5xl
          "
        >
          El mejor obsequio será compartir este día contigo.
        </motion.p>

        {/* ORNAMENTO INFERIOR */}
        <div className="mt-9 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#B59A60]" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#B59A60]" />

          <span className="h-px w-8 bg-[#B59A60]" />
        </div>

      </motion.div>
    </section>
  );
}