import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Images,
  ArrowUpRight,
  X,
  Copy,
  Check,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN DEL ÁLBUM
// ==========================================

const CONFIG_ALBUM = {
  imagen: "/album.png",
  qr: "/qr.jpg",
  codigo: "MX64d02c40",
  aplicacion: "Wedshoots",
  enlace:
    "https://apps.apple.com/mx/app/wedshoots/id660256196",
};

// ==========================================
// PALETA BEIGE, AZUL MARINO Y DORADO
// ==========================================

const COLORES = {
  beige: "#E8DFD0",
  perla: "#F5F2EB",
  azulProfundo: "#142B49",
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

export default function AlbumCompartido() {
  const [open, setOpen] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [errorCopia, setErrorCopia] = useState(false);

  // ==========================================
  // COPIAR CÓDIGO DEL ÁLBUM
  // ==========================================

  const copiarCodigo = async () => {
    try {
      await navigator.clipboard.writeText(
        CONFIG_ALBUM.codigo
      );

      setCopiado(true);
      setErrorCopia(false);
    } catch {
      setErrorCopia(true);
    }
  };

  useEffect(() => {
    if (!copiado) return;

    const timer = setTimeout(() => {
      setCopiado(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [copiado]);

  // ==========================================
  // BLOQUEAR SCROLL AL ABRIR EL MODAL
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.body.style.overflow =
        overflowAnterior;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [open]);

  return (
    <>
      {/* ======================================
          SECCIÓN ÁLBUM COMPARTIDO
      ====================================== */}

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
              border-[#B59A60]/50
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
            viewport={{
              once: true,
              amount: 0.2,
            }}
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
            <p
              className="
                text-[9px]
                font-medium
                uppercase
                tracking-[0.3em]
                text-[#142B49]
                sm:text-[11px]
              "
              style={{
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              Comparte tus recuerdos
            </p>

            <h2
              className="
                mt-4
                text-[2.7rem]
                font-normal
                leading-none
                text-[#142B49]
                sm:text-5xl
                md:text-6xl
              "
            >
              Álbum compartido
            </h2>

            <div className="mt-6">
              <Divisor />
            </div>

            <p
              className="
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
              Cada fotografía será parte de los
              recuerdos que guardaremos de este día.
            </p>
          </motion.div>

          {/* ======================================
              TARJETA PRINCIPAL
          ====================================== */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative
              mx-auto
              mt-10
              grid
              w-full
              max-w-5xl
              grid-cols-1
              overflow-hidden
              border
              border-[#B59A60]
              bg-[#F5F2EB]
              sm:mt-14
              md:grid-cols-2
            "
          >
            {/* ======================================
                IMAGEN DEL ÁLBUM
            ====================================== */}

            <div
              className="
                relative
                flex
                flex-col
                overflow-hidden
                border-b
                border-[#B59A60]
                bg-[#E8DFD0]
                md:border-b-0
                md:border-r
              "
            >
              <div
                className="
                  relative
                  aspect-square
                  w-full
                  flex-1
                  overflow-hidden
                  md:aspect-auto
                  md:min-h-[500px]
                "
              >
                <img
                  src={CONFIG_ALBUM.imagen}
                  alt="Álbum de recuerdos de Brenda y Ángel"
                  loading="lazy"
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    object-center
                  "
                />

                {/* MARCO SOBRE LA IMAGEN */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-3
                    border
                    border-[#E8D19A]
                  "
                />
              </div>

              {/* ETIQUETA INFERIOR */}

              <div
                className="
                  relative
                  border-t
                  border-[#B59A60]
                  bg-[#E8DFD0]
                  px-4
                  py-4
                  text-center
                "
              >
                <p
                  className="
                    text-[9px]
                    uppercase
                    tracking-[0.3em]
                    text-[#142B49]
                    sm:text-[11px]
                  "
                  style={{
                    fontFamily:
                      "'Montserrat', sans-serif",
                  }}
                >
                  Un día para recordar
                </p>
              </div>
            </div>

            {/* ======================================
                INFORMACIÓN DEL ÁLBUM
            ====================================== */}

            <div
              className="
                relative
                flex
                flex-col
                items-center
                justify-center
                px-5
                py-12
                text-center
                sm:px-10
                md:py-16
              "
            >
              {/* ICONO */}

              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#B59A60]
                  text-[#B59A60]
                "
              >
                <Images
                  size={28}
                  strokeWidth={1.2}
                />
              </div>

              <p
                className="
                  mt-6
                  text-[9px]
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-[#142B49]
                  sm:text-[11px]
                "
                style={{
                  fontFamily:
                    "'Montserrat', sans-serif",
                }}
              >
                Nuestros recuerdos
              </p>

              <h3
                className="
                  mt-4
                  text-[2.5rem]
                  font-normal
                  leading-tight
                  text-[#142B49]
                  sm:text-5xl
                "
              >
                Comparte tus fotos
              </h3>

              <div className="mt-6">
                <Divisor pequeno />
              </div>

              <p
                className="
                  mt-6
                  max-w-sm
                  text-lg
                  leading-relaxed
                  text-[#142B49]
                  sm:text-xl
                "
              >
                Captura cada instante especial y
                súbelo a nuestro álbum para revivir
                esta celebración junto a nosotros.
              </p>

              {/* BOTÓN ABRIR ÁLBUM */}

              <button
                type="button"
                onClick={() => {
                  setErrorCopia(false);
                  setOpen(true);
                }}
                className="
                  group
                  mt-8
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  border
                  border-[#B59A60]
                  bg-[#142B49]
                  px-7
                  py-4
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-[#F5F2EB]
                  transition-colors
                  duration-300
                  hover:bg-[#203D60]
                "
                style={{
                  fontFamily:
                    "'Montserrat', sans-serif",
                }}
              >
                Abrir álbum

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                  className="
                    text-[#E8D19A]
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </button>
            </div>
          </motion.div>

          {/* ======================================
              CIERRE DE LA SECCIÓN
          ====================================== */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              mx-auto
              mt-10
              flex
              max-w-xl
              flex-col
              items-center
              text-center
            "
          >
            <Divisor pequeno />

            <p
              className="
                mt-5
                text-xl
                italic
                text-[#142B49]
                sm:text-2xl
              "
            >
              Los mejores recuerdos se comparten.
            </p>

            <div
              className="
                mt-6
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

      {/* ======================================
          MODAL DEL ÁLBUM COMPARTIDO
      ====================================== */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="
              fixed
              inset-0
              z-[100]
              flex
              items-center
              justify-center
              overflow-y-auto
              bg-[#142B49]/75
              px-4
              py-5
            "
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="album-modal-title"
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.97,
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) =>
                event.stopPropagation()
              }
              className="
                relative
                my-auto
                w-full
                max-w-md
                overflow-hidden
                border
                border-[#B59A60]
                bg-[#F5F2EB]
              "
              style={{
                fontFamily:
                  "'Cormorant Garamond', serif",
              }}
            >
              {/* MARCO INTERIOR */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-[6px]
                  z-10
                  border
                  border-[#B59A60]
                "
              />

              {/* ESQUINAS */}

              <Esquina className="left-1 top-1" />

              <Esquina className="right-1 top-1 rotate-90" />

              <Esquina className="bottom-1 right-1 rotate-180" />

              <Esquina className="bottom-1 left-1 -rotate-90" />

              {/* BOTÓN CERRAR */}

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar álbum compartido"
                autoFocus
                className="
                  absolute
                  right-4
                  top-4
                  z-30
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#B59A60]
                  bg-[#E8DFD0]
                  text-[#142B49]
                  transition-colors
                  hover:bg-[#142B49]
                  hover:text-[#F5F2EB]
                "
              >
                <X size={18} strokeWidth={1.5} />
              </button>

              {/* ======================================
                  CONTENIDO DEL MODAL
              ====================================== */}

              <div
                className="
                  relative
                  z-20
                  max-h-[85svh]
                  overflow-y-auto
                  px-6
                  py-10
                  text-center
                  sm:px-9
                "
              >
                {/* ICONO */}

                <div
                  className="
                    mx-auto
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#B59A60]
                    text-[#B59A60]
                  "
                >
                  <Images
                    size={25}
                    strokeWidth={1.2}
                  />
                </div>

                <p
                  className="
                    mt-5
                    text-[9px]
                    uppercase
                    tracking-[0.3em]
                    text-[#142B49]
                  "
                  style={{
                    fontFamily:
                      "'Montserrat', sans-serif",
                  }}
                >
                  Comparte tus recuerdos
                </p>

                <h2
                  id="album-modal-title"
                  className="
                    mt-3
                    text-4xl
                    font-normal
                    text-[#142B49]
                  "
                >
                  Álbum compartido
                </h2>

                <div className="mt-5">
                  <Divisor pequeno />
                </div>

                {/* ======================================
                    APLICACIÓN WEDSHOOTS
                ====================================== */}

                <div className="mt-7">
                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.3em]
                      text-[#142B49]
                    "
                    style={{
                      fontFamily:
                        "'Montserrat', sans-serif",
                    }}
                  >
                    Aplicación
                  </p>

                  <p
                    className="
                      mt-2
                      text-3xl
                      text-[#142B49]
                    "
                  >
                    {CONFIG_ALBUM.aplicacion}
                  </p>

                  <a
                    href={CONFIG_ALBUM.enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-5
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      border
                      border-[#B59A60]
                      bg-[#142B49]
                      px-6
                      py-3
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.2em]
                      text-[#F5F2EB]
                      transition-colors
                      hover:bg-[#203D60]
                    "
                    style={{
                      fontFamily:
                        "'Montserrat', sans-serif",
                    }}
                  >
                    Descargar app

                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#E8D19A]"
                    />
                  </a>
                </div>

                {/* ======================================
                    CÓDIGO DEL ÁLBUM
                ====================================== */}

                <div className="mt-7">
                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.3em]
                      text-[#142B49]
                    "
                    style={{
                      fontFamily:
                        "'Montserrat', sans-serif",
                    }}
                  >
                    Código del álbum
                  </p>

                  <div
                    className="
                      mt-3
                      flex
                      items-center
                      justify-between
                      gap-2
                      border
                      border-[#B59A60]
                      bg-white
                      px-3
                      py-3
                    "
                  >
                    <span
                      className="
                        min-w-0
                        select-all
                        break-all
                        font-mono
                        text-base
                        tracking-[0.1em]
                        text-[#142B49]
                        sm:text-lg
                      "
                    >
                      {CONFIG_ALBUM.codigo}
                    </span>

                    {/* COPIAR CÓDIGO */}

                    <button
                      type="button"
                      onClick={copiarCodigo}
                      aria-label="Copiar código del álbum"
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        border
                        border-[#B59A60]
                        bg-[#E8DFD0]
                        text-[#142B49]
                        transition-colors
                        hover:bg-[#142B49]
                        hover:text-[#F5F2EB]
                      "
                    >
                      {copiado ? (
                        <Check
                          size={18}
                          strokeWidth={1.5}
                        />
                      ) : (
                        <Copy
                          size={17}
                          strokeWidth={1.5}
                        />
                      )}
                    </button>
                  </div>

                  <p
                    aria-live="polite"
                    className="
                      mt-2
                      min-h-[20px]
                      text-sm
                      text-[#142B49]
                    "
                  >
                    {copiado
                      ? "Código copiado correctamente"
                      : errorCopia
                      ? "Selecciona y copia el código manualmente"
                      : "Presiona el icono para copiar"}
                  </p>
                </div>

                {/* ======================================
                    CÓDIGO QR
                ====================================== */}

                <div
                  className="
                    mt-5
                    flex
                    justify-center
                  "
                >
                  <div
                    className="
                      relative
                      border
                      border-[#B59A60]
                      bg-white
                      p-3
                    "
                  >
                    <img
                      src={CONFIG_ALBUM.qr}
                      alt="Código QR del álbum compartido"
                      className="
                        h-40
                        w-40
                        object-contain
                        sm:h-44
                        sm:w-44
                      "
                    />
                  </div>
                </div>

                <p
                  className="
                    mx-auto
                    mt-5
                    max-w-xs
                    text-lg
                    italic
                    leading-relaxed
                    text-[#142B49]
                  "
                >
                  Escanea el código QR o utiliza la
                  aplicación para compartir tus
                  fotografías con nosotros.
                </p>

                {/* INICIALES */}

                <div
                  className="
                    mt-5
                    text-[42px]
                    leading-none
                    text-[#142B49]
                  "
                  style={{
                    fontFamily:
                      "'Pinyon Script', cursive",
                  }}
                >
                  B & A
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}