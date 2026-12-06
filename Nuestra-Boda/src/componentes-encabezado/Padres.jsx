import React from "react";
import { motion } from "framer-motion";

// ==========================================
// CONFIGURACIÓN DE LOS PADRES
// ==========================================

const padres = [
  {
    titulo: "Padres de la novia",
    nombres: [
      "Refugio Vazquez Tellez",
      "Gloria Cruz Francisco",
    ],
  },
  {
    titulo: "Padres del novio",
    nombres: [
      "Rosalino Osorio Osorio",
      "Rosalía Juarez Cruz",
    ],
  },
];

// ==========================================
// PALETA CLÁSICO CELESTIAL
// ==========================================

const COLORES = {
  perla: "#F5F2EB",
  azul: "#87A9C4",
  azulProfundo: "#344B60",
  dorado: "#B59A60",
  doradoTexto: "#92783F",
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
          h-[7px] w-[7px]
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
// COMPONENTE PADRES
// ==========================================

export default function Padres() {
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
          CONTENEDOR PRINCIPAL
      ====================================== */}

      <div
        className="
          relative
          mx-auto
          max-w-5xl
          border
          border-[#B59A60]
          px-4
          py-12
          sm:px-10
          sm:py-16
          md:px-16
          md:py-20
        "
      >
        {/* ======================================
            ESQUINAS DORADAS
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
            flex
            flex-col
            items-center
            text-center
          "
        >
          {/* SUBTÍTULO */}

          <p
            className="
              text-[9px]
              font-medium
              uppercase
              tracking-[0.35em]
              text-[#344B60]
              sm:text-[11px]
            "
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Con amor y gratitud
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
            Nuestros Padres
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
              font-normal
              italic
              leading-relaxed
              text-[#344B60]
              sm:text-xl
              md:text-2xl
            "
          >
            Con la bendición y el amor de quienes nos han
            acompañado en cada paso de nuestras vidas.
          </p>
        </motion.div>

        {/* ======================================
            NOMBRES DE LOS PADRES
        ====================================== */}

        <div
          className="
            relative
            mt-10
            grid
            grid-cols-2
            items-stretch
            sm:mt-14
            md:mt-16
          "
        >
          {/* DIVISOR VERTICAL CENTRAL */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              bottom-0
              left-1/2
              top-0
              w-px
              -translate-x-1/2
              bg-[#B59A60]
            "
          />

          {padres.map((familia, index) => (
            <motion.div
              key={familia.titulo}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.9,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                flex
                min-w-0
                flex-col
                items-center
                justify-start
                px-2
                py-2
                text-center
                sm:px-6
                md:px-10
              "
            >
              {/* TÍTULO DE LA FAMILIA */}

              <h3
                className="
                  text-[9px]
                  font-medium
                  uppercase
                  leading-relaxed
                  tracking-[0.12em]
                  text-[#92783F]
                  sm:text-[11px]
                  sm:tracking-[0.2em]
                  md:text-[12px]
                "
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                {familia.titulo}
              </h3>

              {/* NOMBRES */}

              <div
                className="
                  mt-5
                  flex
                  w-full
                  flex-col
                  items-center
                  sm:mt-8
                "
              >
                {/* PADRE */}

                <p
                  className="
                    flex
                    min-h-[3em]
                    items-center
                    justify-center
                    text-[clamp(18px,4.8vw,25px)]
                    font-medium
                    leading-tight
                    text-[#344B60]
                    sm:min-h-[2.5em]
                    sm:text-[28px]
                    md:text-[32px]
                  "
                >
                  {familia.nombres[0]}
                </p>

                {/* CONECTOR */}

                <span
                  className="
                    my-2
                    text-2xl
                    italic
                    leading-none
                    text-[#B59A60]
                    sm:my-3
                    sm:text-3xl
                  "
                >
                  y
                </span>

                {/* MADRE */}

                <p
                  className="
                    flex
                    min-h-[3em]
                    items-center
                    justify-center
                    text-[clamp(18px,4.8vw,25px)]
                    font-medium
                    leading-tight
                    text-[#344B60]
                    sm:min-h-[2.5em]
                    sm:text-[28px]
                    md:text-[32px]
                  "
                >
                  {familia.nombres[1]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ======================================
            ORNAMENTO INFERIOR
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-8 sm:mt-12"
        >
          <Divisor pequeno />
        </motion.div>

        {/* ======================================
            FRASE FINAL
        ====================================== */}

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mx-auto
            mt-6
            max-w-lg
            px-2
            text-center
            text-lg
            italic
            leading-relaxed
            text-[#344B60]
            sm:mt-8
            sm:text-xl
            md:text-2xl
          "
        >
          Gracias por enseñarnos que el amor es el comienzo
          de todas las cosas bonitas.
        </motion.p>
      </div>
    </section>
  );
}