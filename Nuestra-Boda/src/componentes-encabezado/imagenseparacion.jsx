import React from "react";
import { motion } from "framer-motion";

// ==========================================
// CONFIGURACIÓN DE LA IMAGEN
// ==========================================

const imagenConfig = {
  src: "/final.jpeg",

  // Posición horizontal y vertical
  mobile: "50% 35%",
  tablet: "50% 45%",
  desktop: "50% 50%",
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function ImagenSeparacion() {
  return (
    <section
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-[#F5F2EB]
      "
    >
      {/* CONTENEDOR DE LA FOTOGRAFÍA */}

      <div
        className="
          relative
          h-[85svh]
          min-h-[550px]
          w-full
          overflow-hidden
          sm:min-h-[720px]
          lg:h-screen
          lg:min-h-[750px]
        "
      >
        {/* IMAGEN PRINCIPAL */}

        <motion.img
          src={imagenConfig.src}
          alt="Brenda y Ángel"
          className="
            imagen-separacion
            absolute
            inset-0
            h-full
            w-full
            object-cover
          "
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* POSICIÓN RESPONSIVA */}

        <style>
          {`
            .imagen-separacion {
              object-position: ${imagenConfig.mobile};
            }

            @media (min-width: 640px) {
              .imagen-separacion {
                object-position: ${imagenConfig.tablet};
              }
            }

            @media (min-width: 1024px) {
              .imagen-separacion {
                object-position: ${imagenConfig.desktop};
              }
            }
          `}
        </style>

        {/* MARCO EXTERIOR */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-3
            z-20
            border
            border-[#D8BD82]/80
            sm:inset-5
            md:inset-7
          "
        />

        {/* MARCO INTERIOR */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-[18px]
            z-20
            border
            border-[#F5F2EB]/50
            sm:inset-7
            md:inset-9
          "
        />

        {/* ESQUINAS DORADAS */}

        <div
          className="
            pointer-events-none
            absolute
            left-3
            top-3
            z-20
            h-8
            w-8
            border-l-2
            border-t-2
            border-[#D8BD82]
            sm:left-5
            sm:top-5
            sm:h-12
            sm:w-12
            md:left-7
            md:top-7
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            right-3
            top-3
            z-20
            h-8
            w-8
            border-r-2
            border-t-2
            border-[#D8BD82]
            sm:right-5
            sm:top-5
            sm:h-12
            sm:w-12
            md:right-7
            md:top-7
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            bottom-3
            left-3
            z-20
            h-8
            w-8
            border-b-2
            border-l-2
            border-[#D8BD82]
            sm:bottom-5
            sm:left-5
            sm:h-12
            sm:w-12
            md:bottom-7
            md:left-7
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            bottom-3
            right-3
            z-20
            h-8
            w-8
            border-b-2
            border-r-2
            border-[#D8BD82]
            sm:bottom-5
            sm:right-5
            sm:h-12
            sm:w-12
            md:bottom-7
            md:right-7
          "
        />

        {/* ======================================
            INICIALES DE LOS NOVIOS
        ====================================== */}

        <motion.div
          className="
            absolute
            inset-x-0
            bottom-7
            z-30
            flex
            flex-col
            items-center
            justify-center
            px-5
            text-center
            sm:bottom-9
            md:bottom-12
          "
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
            duration: 1.2,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            className="
              flex
              items-center
              justify-center
              gap-2
              whitespace-nowrap
              leading-none
              sm:gap-4
            "
            style={{
              textShadow:
                "0 2px 5px rgba(0,0,0,0.85), 0 4px 12px rgba(0,0,0,0.55)",
            }}
          >
            {/* INICIAL DE BRENDA */}

            <span
              className="
                font-serif
                text-[7rem]
                font-normal
                text-[#F5F2EB]
                sm:text-[9rem]
                md:text-[11rem]
                lg:text-[13rem]
              "
            >
              B
            </span>

            {/* AMPERSAND DORADO */}

            <span
              className="
                font-cursiveDancing
                text-[3.5rem]
                font-normal
                text-[#D8BD82]
                sm:text-[4.5rem]
                md:text-[5.5rem]
                lg:text-[6.5rem]
              "
            >
              &
            </span>

            {/* INICIAL DE ÁNGEL */}

            <span
              className="
                font-serif
                text-[7rem]
                font-normal
                text-[#F5F2EB]
                sm:text-[9rem]
                md:text-[11rem]
                lg:text-[13rem]
              "
            >
              A
            </span>
          </div>

          {/* ORNAMENTO INFERIOR */}

          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D8BD82] sm:w-16" />

            <span className="h-2 w-2 rotate-45 bg-[#D8BD82]" />

            <span className="h-px w-10 bg-[#D8BD82] sm:w-16" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}