import React from "react";
import { motion } from "framer-motion";
import {
  Church,
  Wine,
  UtensilsCrossed,
  Music2,
} from "lucide-react";

// ==========================================
// PALETA BEIGE, AZUL MARINO Y DORADO
// ==========================================

const COLORES = {
  beige: "#E8DFD0",
  perla: "#F5F2EB",
  azulProfundo: "#142B49",
  dorado: "#B59A60",
  doradoClaro: "#B59A60",
};

// ==========================================
// ITINERARIO DE BRENDA Y ÁNGEL
// ==========================================

const events = [
  {
    time: "1:00",
    period: "P. M.",
    title: "Ceremonia",
    icon: Church,
  },
  {
    time: "3:00",
    period: "P. M.",
    title: "Recepción",
    icon: Wine,
  },
  {
    time: "3:30",
    period: "P. M.",
    title: "Comida",
    icon: UtensilsCrossed,
  },
  {
    time: "4:00",
    period: "P. M.",
    title: "Fiesta",
    icon: Music2,
  },
];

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
        stroke={COLORES.doradoClaro}
        strokeWidth="1.3"
      />

      <path
        d="M9 43 V9 H43"
        stroke={COLORES.doradoClaro}
        strokeWidth="0.8"
      />

      <path
        d="M2 25 Q25 25 25 2"
        stroke={COLORES.doradoClaro}
        strokeWidth="1.1"
      />

      <path
        d="M9 19 Q19 19 19 9"
        stroke={COLORES.doradoClaro}
        strokeWidth="0.8"
      />

      <rect
        x="29"
        y="5"
        width="5"
        height="5"
        transform="rotate(45 31.5 7.5)"
        fill={COLORES.doradoClaro}
      />

      <rect
        x="5"
        y="29"
        width="5"
        height="5"
        transform="rotate(45 7.5 31.5)"
        fill={COLORES.doradoClaro}
      />
    </svg>
  );
}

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
          ${pequeno ? "w-8" : "w-14 sm:w-24"}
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
          ${pequeno ? "w-8" : "w-14 sm:w-24"}
        `}
      />
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function ItinerarioPremium() {
  return (
    <section
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-[#E8DFD0]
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
        {/* MARCO INTERIOR */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-[5px]
            border
            border-[#B59A60]/60
          "
        />

        {/* ESQUINAS ORNAMENTALES */}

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
            relative
            mx-auto
            flex
            max-w-2xl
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
              tracking-[0.3em]
              text-[#142B49]
              sm:text-[11px]
              sm:tracking-[0.4em]
            "
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Programa de celebración
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              mt-4
              text-[3rem]
              font-normal
              leading-none
              text-[#142B49]
              sm:text-6xl
              md:text-7xl
            "
          >
            Itinerario
          </h2>

          {/* DIVISOR */}

          <div className="mt-6 sm:mt-8">
            <Divisor />
          </div>

          {/* FRASE INTRODUCTORIA */}

          <p
            className="
              mx-auto
              mt-6
              max-w-xl
              text-lg
              italic
              leading-relaxed
              text-[#142B49]
              sm:text-xl
              md:text-2xl
            "
          >
            Cada momento ha sido preparado para
            compartirlo contigo.
          </p>
        </motion.div>

        {/* ======================================
            CONTENEDOR DEL ITINERARIO
        ====================================== */}

        <div
          className="
            relative
            mx-auto
            mt-10
            max-w-4xl
            border
            border-[#B59A60]
            bg-[#F5F2EB]
            p-2
            sm:mt-14
            sm:p-3
            md:mt-16
          "
        >
          {/* MARCO INTERIOR */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-1
              border
              border-[#B59A60]
            "
          />

          {/* ======================================
              LISTA DE EVENTOS
          ====================================== */}

          <div className="relative px-2 sm:px-5 md:px-8">
            {events.map((event, index) => {
              const Icon = event.icon;

              return (
                <motion.article
                  key={event.title}
                  initial={{
                    opacity: 0,
                    y: 25,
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
                    duration: 0.8,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`
                    relative
                    grid
                    grid-cols-[76px_minmax(0,1fr)]
                    items-center
                    gap-3
                    py-7
                    sm:grid-cols-[135px_minmax(0,1fr)]
                    sm:gap-7
                    sm:py-10
                    md:grid-cols-[175px_minmax(0,1fr)]
                    md:gap-10
                    md:py-12
                    ${
                      index !== events.length - 1
                        ? "border-b border-[#B59A60]/50"
                        : ""
                    }
                  `}
                >
                  {/* ==================================
                      HORA DEL EVENTO
                  ================================== */}

                  <div
                    className="
                      flex
                      h-full
                      flex-col
                      items-center
                      justify-center
                      border-r
                      border-[#B59A60]/50
                      pr-3
                      text-center
                      sm:pr-7
                    "
                  >
                    <span
                      className="
                        text-[2rem]
                        font-normal
                        leading-none
                        text-[#142B49]
                        sm:text-5xl
                        md:text-6xl
                      "
                    >
                      {event.time}
                    </span>

                    <span
                      className="
                        mt-2
                        text-[9px]
                        font-medium
                        uppercase
                        tracking-[0.2em]
                        text-[#142B49]
                        sm:mt-3
                        sm:text-[11px]
                      "
                      style={{
                        fontFamily:
                          "'Montserrat', sans-serif",
                      }}
                    >
                      {event.period}
                    </span>
                  </div>

                  {/* ==================================
                      INFORMACIÓN DEL EVENTO
                  ================================== */}

                  <div
                    className="
                      flex
                      min-w-0
                      items-center
                      gap-3
                      sm:gap-5
                      md:gap-7
                    "
                  >
                    {/* ICONO PARA COMPUTADORA */}

                    <div
                      className="
                        hidden
                        h-14
                        w-14
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#B59A60]
                        bg-[#F5F2EB]
                        text-[#B59A60]
                        sm:flex
                        md:h-16
                        md:w-16
                      "
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.15}
                      />
                    </div>

                    {/* CONTENIDO */}

                    <div className="min-w-0">
                      {/* ICONO PARA CELULAR */}

                      <div
                        className="
                          mb-2
                          flex
                          items-center
                          gap-3
                          sm:hidden
                        "
                      >
                        <div
                          className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-[#B59A60]
                            text-[#B59A60]
                          "
                        >
                          <Icon
                            size={19}
                            strokeWidth={1.3}
                          />
                        </div>

                        <span className="h-px w-8 bg-[#B59A60]" />
                      </div>

                      {/* NOMBRE DEL EVENTO */}

                      <h3
                        className="
                          text-[1.8rem]
                          font-normal
                          leading-tight
                          text-[#142B49]
                          sm:text-4xl
                          md:text-[2.8rem]
                        "
                      >
                        {event.title}
                      </h3>

                      {/* DESCRIPCIÓN */}

                      <p
                        className="
                          mt-2
                          max-w-lg
                          text-base
                          leading-relaxed
                          text-[#142B49]
                          sm:mt-3
                          sm:text-lg
                          md:text-xl
                        "
                      >
                        {event.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* ======================================
            CIERRE DE LA SECCIÓN
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="
            relative
            mx-auto
            mt-10
            flex
            max-w-xl
            flex-col
            items-center
            text-center
            sm:mt-14
          "
        >
          {/* ORNAMENTO DORADO */}

          <Divisor pequeno />

          {/* TEXTO FINAL */}

          <p
            className="
              mt-6
              text-[10px]
              font-medium
              uppercase
              tracking-[0.35em]
              text-[#142B49]
              sm:text-[11px]
            "
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Te esperamos
          </p>

          <p
            className="
              mt-3
              text-[25px]
              italic
              leading-tight
              text-[#142B49]
              sm:text-[30px]
              md:text-[34px]
            "
          >
            para celebrar juntos cada instante
          </p>

          {/* INICIALES DE LOS NOVIOS */}

          <div
            className="
              mt-7
              text-[48px]
              leading-none
              text-[#142B49]
              sm:text-[58px]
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