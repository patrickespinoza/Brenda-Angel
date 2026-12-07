import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Countdown from "./componentes-encabezado/encabeza-cuenta";

// ==========================================
// CONFIGURACIÓN EDITABLE
// ==========================================

const CONFIG_PORTADA = {
  novia: "Brenda",
  novio: "Ángel",
  imagen: "/portada.png",
  fecha: "2026-12-26T00:00:00",
};

// ==========================================
// SOMBRAS PARA LOS NOMBRES
// ==========================================

const SOMBRA_NOMBRES = {
  fontFamily: "'Pinyon Script', cursive",
  textShadow: `
    0px 1px 2px rgba(0,0,0,0.95),
    0px 3px 6px rgba(0,0,0,0.75),
    0px 5px 12px rgba(0,0,0,0.45)
  `,
  WebkitTextStroke: "0.25px rgba(0,0,0,0.35)",
};

// ==========================================
// SOMBRAS PARA EL CONTADOR
// ==========================================

const SOMBRA_CONTADOR = {
  textShadow: `
    0px 1px 2px rgba(0,0,0,1),
    0px 2px 5px rgba(0,0,0,0.95),
    0px 4px 10px rgba(0,0,0,0.65)
  `,
};

// ==========================================
// COMPONENTE PORTADA
// ==========================================

export default function Portada({
  mostrarContenido = false,
}) {
  const portadaRef = useRef(null);

  const bajarContenido = () => {
    const portada = portadaRef.current;

    if (portada) {
      window.scrollTo({
        top:
          portada.getBoundingClientRect().bottom +
          window.scrollY,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={portadaRef}
      className="
        relative
        min-h-[100svh]
        w-full
        overflow-hidden
        bg-black
        text-white
      "
    >
      {/* ======================================
          IMAGEN PRINCIPAL
      ====================================== */}

      <motion.img
        src={CONFIG_PORTADA.imagen}
        alt={`${CONFIG_PORTADA.novia} y ${CONFIG_PORTADA.novio}`}
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          object-[center_50%]
          md:object-[center_40%]
        "
        initial={{
          opacity: 0,
          scale: 1.04,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 1.04,
              }
        }
        transition={{
          opacity: {
            duration: 1.3,
          },
          scale: {
            duration: 8,
            ease: "easeOut",
          },
        }}
      />

      {/* ======================================
          OSCURECIMIENTO INFERIOR

          NOMBRES Y CONTADOR
          CELULAR Y COMPUTADORA
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          z-[1]
          h-[40%]
          w-full
        "
        style={{
          background: `
            linear-gradient(
              to top,
              rgba(0, 0, 0, 0.65) 0%,
              rgba(0, 0, 0, 0.40) 40%,
              rgba(0, 0, 0, 0.15) 75%,
              rgba(0, 0, 0, 0) 100%
            )
          `,
        }}
      />

      {/* ======================================
          MARCO EXTERIOR
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-3
          z-20
          border
          border-white/50
          sm:inset-5
          md:inset-5
        "
      />

      {/* ======================================
          MARCO INTERIOR
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-[18px]
          z-20
          border
          border-white/20
          sm:inset-7
          md:inset-7
        "
      />

      {/* ======================================
          CONTENIDO PRINCIPAL

          TODO EN LA PARTE INFERIOR
      ====================================== */}

      <motion.div
        className="
          relative
          z-10
          flex
          min-h-[100svh]
          w-full
          flex-col
          items-center
          justify-end
          gap-0
          px-6
          pb-8
          pt-10
          text-center
          sm:px-10
          md:pb-8
          lg:px-12
        "
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: mostrarContenido ? 1 : 0,
        }}
        transition={{
          duration: 1.2,
          delay: 0.2,
        }}
      >
        {/* ======================================
            NOMBRES DE LOS NOVIOS
        ====================================== */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={
            mostrarContenido
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          transition={{
            duration: 1.1,
            delay: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            w-full
            font-normal
            text-white
          "
          style={SOMBRA_NOMBRES}
        >
          {/* ======================================
              CELULAR - UN SOLO RENGLÓN
          ====================================== */}

          <span
            className="
              flex
              w-full
              items-baseline
              justify-center
              gap-2
              whitespace-nowrap
              text-[clamp(34px,12vw,75px)]
              leading-[0.95]
              sm:gap-3
              md:hidden
            "
          >
            <span>
              {CONFIG_PORTADA.novia}
            </span>

            <span
              className="
                text-[0.65em]
                leading-none
              "
            >
              &
            </span>

            <span>
              {CONFIG_PORTADA.novio}
            </span>
          </span>

          {/* ======================================
              COMPUTADORA - DISEÑO ORIGINAL
          ====================================== */}

          <span
            className="
              hidden
              items-baseline
              justify-center
              gap-4
              whitespace-nowrap
              leading-[0.85]
              md:flex
              md:text-[5.5rem]
              lg:gap-6
              lg:text-[7rem]
              xl:text-[8rem]
            "
          >
            <span>
              {CONFIG_PORTADA.novia}
            </span>

            <span
              className="
                text-[3.5rem]
                lg:text-[4.5rem]
                xl:text-[5rem]
              "
            >
              &
            </span>

            <span>
              {CONFIG_PORTADA.novio}
            </span>
          </span>
        </motion.h1>

        {/* ======================================
            BLOQUE INFERIOR

            PEGADO A LOS NOMBRES
        ====================================== */}

        <div
          className="
            mt-1
            flex
            w-full
            max-w-[580px]
            flex-col
            items-center
          "
        >
          {/* ======================================
              CUENTA REGRESIVA
          ====================================== */}

          <motion.div
            className="
              portada-contador
              w-full
              px-1
              py-0
              text-white
              sm:px-4
            "
            style={SOMBRA_CONTADOR}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {
                    opacity: 0,
                    y: 20,
                  }
            }
            transition={{
              duration: 1,
              delay: 1,
            }}
          >
            {/* TEXTO FALTAN */}

            <p
              className="
                mb-1
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.45em]
                text-white
                sm:text-[11px]
              "
            >
              Faltan
            </p>

            {/* CONTADOR */}

            <div
              className="
                w-full
                text-white
                [&_*]:!text-white
              "
            >
              <Countdown
                targetDate={CONFIG_PORTADA.fecha}
              />
            </div>
          </motion.div>

          {/* ======================================
              BOTÓN PARA BAJAR
          ====================================== */}

          <motion.button
            type="button"
            onClick={bajarContenido}
            aria-label="Continuar hacia la invitación"
            className="
              mt-3
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              border
              border-white/80
              bg-transparent
              text-white
              transition-colors
              duration-300
              hover:bg-white
              hover:text-black
              md:mt-2
              md:h-8
              md:w-8
            "
            style={{
              boxShadow:
                "0 2px 5px rgba(0,0,0,0.55)",
            }}
            initial={{
              opacity: 0,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: [0, 3, 0],
                  }
                : {
                    opacity: 0,
                  }
            }
            transition={{
              opacity: {
                duration: 0.8,
                delay: 1.2,
              },
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <ChevronDown
              size={18}
              strokeWidth={1.8}
            />
          </motion.button>
        </div>
      </motion.div>

      {/* ======================================
          REFUERZO DE LEGIBILIDAD DEL CONTADOR
      ====================================== */}

      <style>{`
        .portada-contador * {
          color: #FFFFFF !important;

          text-shadow:
            0px 1px 2px rgba(0,0,0,1),
            0px 2px 5px rgba(0,0,0,0.85),
            0px 4px 8px rgba(0,0,0,0.55)
            !important;
        }
      `}</style>
    </section>
  );
}