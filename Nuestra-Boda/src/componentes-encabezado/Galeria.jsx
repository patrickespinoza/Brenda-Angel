import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Carousel from "./carrusel";

// ==========================================
// PALETA CLÁSICO CELESTIAL
// ==========================================

const COLORES = {
  perla: "#F5F2EB",
  azul: "#87A9C4",
  azulProfundo: "#344B60",
  dorado: "#B59A60",
  doradoClaro: "#E8D19A",
};

// ==========================================
// ANIMACIONES
// ==========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// DIVISOR DORADO
// ==========================================

function Divisor({ pequeno = false }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3"
    >
      <span
        className={`
          h-px bg-[#B59A60]
          ${pequeno ? "w-8 sm:w-12" : "w-14 sm:w-24"}
        `}
      />

      <span
        className="
          h-[7px]
          w-[7px]
          rotate-45
          bg-[#B59A60]
        "
      />

      <span
        className={`
          h-px bg-[#B59A60]
          ${pequeno ? "w-8 sm:w-12" : "w-14 sm:w-24"}
        `}
      />
    </div>
  );
}

// ==========================================
// ESQUINAS ORNAMENTALES
// ==========================================

function Esquina({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 60"
      fill="none"
      className={`
        pointer-events-none
        absolute
        h-10 w-10
        sm:h-14 sm:w-14
        ${className}
      `}
    >
      <path
        d="M2 58 V2 H58"
        stroke={COLORES.dorado}
        strokeWidth="1.3"
      />

      <path
        d="M9 43 V9 H43"
        stroke={COLORES.dorado}
        strokeWidth="0.8"
      />

      <path
        d="M2 25 Q25 25 25 2"
        stroke={COLORES.dorado}
        strokeWidth="1.1"
      />

      <path
        d="M9 19 Q19 19 19 9"
        stroke={COLORES.dorado}
        strokeWidth="0.8"
      />

      <rect
        x="29"
        y="5"
        width="5"
        height="5"
        transform="rotate(45 31.5 7.5)"
        fill={COLORES.dorado}
      />

      <rect
        x="5"
        y="29"
        width="5"
        height="5"
        transform="rotate(45 7.5 31.5)"
        fill={COLORES.dorado}
      />
    </svg>
  );
}

// ==========================================
// COMPONENTE NUESTRA HISTORIA
// ==========================================

export default function NuestraHistoria() {
  return (
    <section
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-[#F5F2EB]
        px-4
        py-12
        sm:px-8
        sm:py-16
        md:px-12
        md:py-24
      "
      style={{
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      {/* ======================================
          MARCO PRINCIPAL
      ====================================== */}

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-6xl
          border
          border-[#B59A60]
          px-4
          py-12
          sm:px-8
          sm:py-16
          md:px-12
          md:py-20
        "
      >
        {/* ======================================
            ESQUINAS ORNAMENTALES
        ====================================== */}

        <Esquina className="left-1 top-1" />

        <Esquina className="right-1 top-1 rotate-90" />

        <Esquina className="bottom-1 right-1 rotate-180" />

        <Esquina className="bottom-1 left-1 -rotate-90" />

        {/* ======================================
            ENCABEZADO
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mx-auto
            flex
            max-w-3xl
            flex-col
            items-center
            text-center
          "
        >
          {/* CORAZÓN DORADO */}

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border
              border-[#B59A60]
              text-[#B59A60]
              sm:h-16
              sm:w-16
            "
          >
            <Heart
              size={26}
              strokeWidth={1.1}
            />
          </div>

          {/* SUBTÍTULO */}

          <p
            className="
              mt-6
              max-w-[280px]
              text-[9px]
              font-medium
              uppercase
              leading-relaxed
              tracking-[0.25em]
              text-[#344B60]
              sm:max-w-none
              sm:text-[11px]
              sm:tracking-[0.35em]
            "
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Un recorrido por nuestros recuerdos
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              mt-4
              text-[2.7rem]
              font-normal
              leading-none
              text-[#344B60]
              sm:text-5xl
              md:text-6xl
            "
          >
            Nuestra historia
          </h2>

          {/* DIVISOR DORADO */}

          <div className="mt-6 sm:mt-8">
            <Divisor />
          </div>

          {/* FRASE INTRODUCTORIA */}

          <p
            className="
              mx-auto
              mt-6
              max-w-xl
              px-2
              text-lg
              italic
              leading-relaxed
              text-[#344B60]
              sm:text-xl
              md:text-2xl
            "
          >
            Cada imagen guarda un instante, una sonrisa
            y un recuerdo que nos trajo hasta aquí.
          </p>
        </motion.div>

        {/* ======================================
            CONTENEDOR DE LA GALERÍA
        ====================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            mx-auto
            mt-10
            w-full
            max-w-4xl
            sm:mt-12
            md:mt-14
          "
        >
          {/* ======================================
              MARCO DORADO DEL CARRUSEL
          ====================================== */}

          <div
            className="
              relative
              border
              border-[#B59A60]
              bg-[#F5F2EB]
              p-3
              sm:p-4
              md:p-5
            "
          >
            {/* MARCO INTERIOR */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-[5px]
                border
                border-[#B59A60]
                sm:inset-2
              "
            />

            {/* ESQUINA SUPERIOR IZQUIERDA */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                left-1
                top-1
                h-6
                w-6
                border-l-2
                border-t-2
                border-[#B59A60]
                sm:h-8
                sm:w-8
              "
            />

            {/* ESQUINA SUPERIOR DERECHA */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                right-1
                top-1
                h-6
                w-6
                border-r-2
                border-t-2
                border-[#B59A60]
                sm:h-8
                sm:w-8
              "
            />

            {/* ESQUINA INFERIOR IZQUIERDA */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                bottom-1
                left-1
                h-6
                w-6
                border-b-2
                border-l-2
                border-[#B59A60]
                sm:h-8
                sm:w-8
              "
            />

            {/* ESQUINA INFERIOR DERECHA */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                bottom-1
                right-1
                h-6
                w-6
                border-b-2
                border-r-2
                border-[#B59A60]
                sm:h-8
                sm:w-8
              "
            />

            {/* ======================================
                CARRUSEL DE FOTOGRAFÍAS
            ====================================== */}

            <div
              className="
                relative
                z-10
                w-full
                overflow-hidden
                bg-[#F5F2EB]
              "
            >
              <Carousel />
            </div>
          </div>
        </motion.div>

        {/* ======================================
            FRASE FINAL
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mx-auto
            mt-10
            flex
            max-w-xl
            flex-col
            items-center
            text-center
            sm:mt-12
            md:mt-14
          "
        >
          {/* ORNAMENTO */}

          <Divisor pequeno />

          {/* PRIMERA FRASE */}

          <p
            className="
              mt-6
              text-[9px]
              font-medium
              uppercase
              leading-relaxed
              tracking-[0.25em]
              text-[#344B60]
              sm:text-[11px]
              sm:tracking-[0.3em]
            "
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Y lo mejor de nuestra historia
          </p>

          {/* SEGUNDA FRASE */}

          <p
            className="
              mt-4
              text-[24px]
              italic
              leading-tight
              text-[#344B60]
              sm:text-[30px]
              md:text-[34px]
            "
          >
            apenas está por comenzar
          </p>

          {/* INICIALES DE LOS NOVIOS */}

          <div
            className="
              mt-7
              text-[45px]
              leading-none
              text-[#B59A60]
              sm:text-[55px]
            "
            style={{
              fontFamily: "'Pinyon Script', cursive",
            }}
          >
            B & A
          </div>
        </motion.div>
      </div>
    </section>
  );
}