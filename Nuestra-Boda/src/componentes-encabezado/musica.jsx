import React, { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

// ==========================================
// CONFIGURACIÓN EDITABLE
// ==========================================

const CONFIG_MUSICA = {
  cancion: "/musica.mp3",
  volumen: 0.45,
  nombres: "Brenda & Ángel",
  inicialNovia: "B",
  inicialNovio: "A",
};

// ==========================================
// PALETA BEIGE, AZUL MARINO Y DORADO
// ==========================================

const COLORES = {
  azul: "#142B49",
  perla: "#F5F2EB",
  dorado: "#B59A60",
  azulProfundo: "#142B49",
  papel: "#FAF9F6",
  fondo: "#E8DFD0",
};

// ==========================================
// COMPONENTE MÚSICA + SOBRE
// ==========================================

export default function Musica({ onContinuar }) {
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const aperturaRef = useRef(false);

  const [mostrarModal, setMostrarModal] = useState(true);
  const [abierto, setAbierto] = useState(false);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [silenciado, setSilenciado] = useState(false);

  // ==========================================
  // BLOQUEAR SCROLL DURANTE LA INTRODUCCIÓN
  // ==========================================

  useEffect(() => {
    if (!mostrarModal) return;

    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [mostrarModal]);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  // ==========================================
  // ABRIR SOBRE E INICIAR MÚSICA
  // ==========================================

  const iniciarExperiencia = (conSonido = true) => {
    if (aperturaRef.current) return;

    aperturaRef.current = true;
    setAbierto(true);

    const audio = audioRef.current;

    if (audio) {
      audio.volume = CONFIG_MUSICA.volumen;
      audio.muted = !conSonido;

      setSilenciado(!conSonido);

      if (conSonido) {
        audio
          .play()
          .then(() => setReproduciendo(true))
          .catch((error) => {
            console.warn(
              "No fue posible reproducir la música:",
              error
            );

            setReproduciendo(false);
          });
      } else {
        audio.pause();
        setReproduciendo(false);
      }
    }

    timerRef.current = setTimeout(() => {
      window.scrollTo(0, 0);

      onContinuar?.();

      setMostrarModal(false);
    }, 2400);
  };

  // ==========================================
  // REPRODUCIR / PAUSAR
  // ==========================================

  const alternarReproduccion = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        audio.muted = false;
        setSilenciado(false);

        await audio.play();

        setReproduciendo(true);
      } catch (error) {
        console.warn(error);
      }
    } else {
      audio.pause();
      setReproduciendo(false);
    }
  };

  // ==========================================
  // SILENCIAR / ACTIVAR SONIDO
  // ==========================================

  const alternarSilencio = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      alternarReproduccion();
      return;
    }

    audio.muted = !audio.muted;

    setSilenciado(audio.muted);
  };

  return (
    <>
      {/* ======================================
          AUDIO INDEPENDIENTE
      ====================================== */}

      <audio
        ref={audioRef}
        src={CONFIG_MUSICA.cancion}
        loop
        preload="auto"
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
      />

      {/* ======================================
          INTRODUCCIÓN CON SOBRE
      ====================================== */}

      <AnimatePresence>
        {mostrarModal && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.05,
            }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Invitación de ${CONFIG_MUSICA.nombres}`}
            className="
              fixed inset-0
              z-[9999]
              flex
              flex-col
              items-center
              justify-center
              overflow-hidden
              px-5
            "
            style={{
              background:
                "radial-gradient(ellipse at center, #F5F2EB 0%, #E8DFD0 65%, #E8DFD0 100%)",
            }}
          >
            {/* ======================================
                SOBRE PRINCIPAL
            ====================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
              className="relative"
              style={{
                width: "min(78vw, 390px, 43svh)",
                aspectRatio: "0.85",
                perspective: "1200px",
              }}
            >
              {/* PARTE POSTERIOR */}

              <div
                className="absolute inset-0"
                style={{
                  background: "#E9E5DF",
                  boxShadow:
                    "12px 20px 35px rgba(0,0,0,0.15)",
                }}
              />

              {/* ======================================
                  TARJETA INTERIOR
              ====================================== */}

              <motion.div
                initial={{ y: 0 }}
                animate={{
                  y: abierto ? "-65%" : 0,
                }}
                transition={{
                  duration: 1.1,
                  delay: abierto ? 1 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  absolute
                  inset-[5%]
                  z-[2]
                  flex
                  flex-col
                  items-center
                  justify-center
                  bg-white
                  shadow-md
                "
              >
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-3
                    border
                    border-[#B59A60]
                  "
                />

                <p
                  className="
                    text-[9px]
                    uppercase
                    tracking-[0.35em]
                    text-[#142B49]
                  "
                >
                  Nuestra boda
                </p>

                <span
                  className="
                    mt-4
                    text-[clamp(45px,13vw,75px)]
                    leading-none
                  "
                  style={{
                    fontFamily: "'Pinyon Script', cursive",
                    color: COLORES.azul,
                  }}
                >
                  {CONFIG_MUSICA.inicialNovia}
                  {" & "}
                  {CONFIG_MUSICA.inicialNovio}
                </span>

                <div className="my-4 h-px w-16 bg-[#B59A60]" />

                <p
                  className="
                    font-serif
                    text-xs
                    tracking-widest
                    text-[#142B49]
                  "
                >
                  {CONFIG_MUSICA.nombres}
                </p>
              </motion.div>

              {/* ======================================
                  PARTE FRONTAL DEL SOBRE
              ====================================== */}

              <svg
                viewBox="0 0 400 470"
                preserveAspectRatio="none"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  z-10
                  h-full
                  w-full
                "
              >
                <defs>
                  <linearGradient
                    id="papelSobre"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#FFFFFF"
                    />

                    <stop
                      offset="100%"
                      stopColor="#EFEDE8"
                    />
                  </linearGradient>
                </defs>

                <path
                  d="M0 0 L230 260 L0 470 Z"
                  fill="#F7F6F3"
                />

                <path
                  d="M400 0 L170 260 L400 470 Z"
                  fill="#EEECE7"
                />

                <path
                  d="
                    M0 470
                    L0 280
                    L200 160
                    L400 280
                    L400 470
                    Z
                  "
                  fill="url(#papelSobre)"
                  stroke="#E7E4DE"
                  strokeWidth="1"
                />
              </svg>

              {/* ======================================
                  SOLAPA SUPERIOR ANIMADA
              ====================================== */}

              <motion.div
                initial={{
                  rotateX: 0,
                }}
                animate={{
                  rotateX: abierto ? 180 : 0,
                  zIndex: abierto ? 1 : 20,
                }}
                transition={{
                  rotateX: {
                    duration: 1,
                    delay: abierto ? 0.35 : 0,
                    ease: "easeInOut",
                  },
                  zIndex: {
                    delay: abierto ? 0.85 : 0,
                    duration: 0,
                  },
                }}
                className="
                  absolute
                  left-0
                  top-0
                  w-full
                "
                style={{
                  height: "67%",
                  transformOrigin: "top center",
                }}
              >
                <svg
                  viewBox="0 0 400 310"
                  preserveAspectRatio="none"
                  className="
                    h-full
                    w-full
                    overflow-visible
                  "
                >
                  <path
                    d="
                      M0 0
                      H400
                      V135
                      Q400 155 382 174
                      L220 300
                      Q200 316 180 300
                      L18 174
                      Q0 155 0 135
                      Z
                    "
                    fill="#FAF9F6"
                    stroke="#E9E6E0"
                    style={{
                      filter:
                        "drop-shadow(3px 5px 4px rgba(0,0,0,0.10))",
                    }}
                  />
                </svg>
              </motion.div>

              {/* ======================================
                  FLORES Y RAMAS SECAS
              ====================================== */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-[45%]
                  z-30
                  w-[70%]
                  -translate-x-1/2
                  -translate-y-1/2
                "
              >
                <motion.div
                  animate={{
                    opacity: abierto ? 0 : 1,
                    scale: abierto ? 0.85 : 1,
                    y: abierto ? 10 : 0,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                >
                  <svg
                    viewBox="0 0 280 350"
                    className="w-full overflow-visible"
                  >
                    <defs>
                      <radialGradient id="petaloSobre">
                        <stop
                          offset="0%"
                          stopColor="#FFFFFF"
                        />

                        <stop
                          offset="100%"
                          stopColor="#DEDBD2"
                        />
                      </radialGradient>
                    </defs>

                    {/* RAMAS SECAS */}

                    {[0, 1].map((rama) => (
                      <g
                        key={rama}
                        transform={`translate(${rama * 35},0)`}
                      >
                        <path
                          d="M140 290 Q110 150 65 0"
                          fill="none"
                          stroke="#8C7A60"
                          strokeWidth="1.5"
                        />

                        {Array.from({
                          length: 11,
                        }).map((_, i) => {
                          const y = 25 + i * 21;
                          const x = 70 + i * 6;

                          return (
                            <g key={i}>
                              <path
                                d={`M${x} ${y} l-15 -22`}
                                stroke="#9A886E"
                                fill="none"
                              />

                              <path
                                d={`M${x} ${y} l13 -18`}
                                stroke="#9A886E"
                                fill="none"
                              />
                            </g>
                          );
                        })}
                      </g>
                    ))}

                    {/* FLORES BLANCAS */}

                    {[
                      [90, 260],
                      [180, 260],
                      [140, 235],
                    ].map(([x, y], flor) => (
                      <g
                        key={flor}
                        transform={`translate(${x},${y})`}
                        style={{
                          filter:
                            "drop-shadow(3px 5px 3px rgba(0,0,0,0.12))",
                        }}
                      >
                        {Array.from({
                          length: 8,
                        }).map((_, i) => (
                          <ellipse
                            key={i}
                            cx="0"
                            cy="-28"
                            rx="15"
                            ry="35"
                            fill="url(#petaloSobre)"
                            transform={`rotate(${i * 45})`}
                          />
                        ))}

                        <circle
                          r="13"
                          fill="#F5F2EB"
                        />
                      </g>
                    ))}
                  </svg>
                </motion.div>
              </div>

              {/* ======================================
                  SELLO DE CERA
              ====================================== */}

              <div
                className="
                  absolute
                  left-1/2
                  top-[64%]
                  z-40
                  w-[20%]
                  -translate-x-1/2
                  -translate-y-1/2
                "
              >
                <motion.button
                  type="button"
                  onClick={() => iniciarExperiencia(true)}
                  disabled={abierto}
                  aria-label="Abrir invitación con música"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  animate={{
                    opacity: abierto ? 0 : 1,
                    scale: abierto ? 0.5 : 1,
                  }}
                  transition={{
                    duration: 0.45,
                  }}
                  className="
                    flex
                    aspect-square
                    w-full
                    cursor-pointer
                    items-center
                    justify-center
                    rounded-full
                  "
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #FFFFFF, #E6E1D7)",
                    boxShadow: `
                      inset 0 0 0 4px #F8F6F0,
                      4px 6px 8px rgba(0,0,0,0.20)
                    `,
                  }}
                >
                  <svg
                    viewBox="0 0 80 80"
                    className="w-[70%]"
                    fill="none"
                    stroke="#D0CBBF"
                    strokeWidth="2"
                  >
                    <path d="M40 65 Q35 35 48 12" />

                    {[0, 1, 2, 3, 4].map((i) => (
                      <g key={i}>
                        <ellipse
                          cx="32"
                          cy={25 + i * 7}
                          rx="5"
                          ry="10"
                          transform={`rotate(-40 32 ${25 + i * 7})`}
                        />

                        <ellipse
                          cx="47"
                          cy={20 + i * 7}
                          rx="5"
                          ry="10"
                          transform={`rotate(40 47 ${20 + i * 7})`}
                        />
                      </g>
                    ))}
                  </svg>
                </motion.button>
              </div>
            </motion.div>

            {/* ======================================
                INICIALES Y TEXTO INFERIOR
            ====================================== */}

            <motion.div
              animate={{
                opacity: abierto ? 0 : 1,
                y: abierto ? 15 : 0,
              }}
              transition={{
                duration: 0.5,
              }}
              className="
                mt-7
                flex
                flex-col
                items-center
                text-center
                sm:mt-9
              "
            >
              {/* INICIALES */}

              <div
                className="
                  flex
                  items-baseline
                  justify-center
                  gap-3
                  leading-none
                "
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  color: COLORES.azul,
                }}
              >
                <span className="text-[clamp(55px,15vw,90px)]">
                  {CONFIG_MUSICA.inicialNovia}
                </span>

                <span className="text-[clamp(30px,8vw,45px)]">
                  &
                </span>

                <span className="text-[clamp(55px,15vw,90px)]">
                  {CONFIG_MUSICA.inicialNovio}
                </span>
              </div>

              {/* DIVISOR DECORATIVO */}

              <div
                className="
                  my-4
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                <div className="h-px w-12 bg-[#B59A60]" />

                <div
                  className="
                    h-1.5
                    w-1.5
                    rotate-45
                    bg-[#B59A60]
                  "
                />

                <div className="h-px w-12 bg-[#B59A60]" />
              </div>

              {/* NUESTRA BODA */}

              <p
                className="
                  font-serif
                  text-[11px]
                  uppercase
                  tracking-[0.45em]
                  text-[#142B49]
                "
              >
                Nuestra boda
              </p>

              {/* TOCA PARA ABRIR */}

              <motion.button
                type="button"
                disabled={abierto}
                onClick={() => iniciarExperiencia(true)}
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
                className="
                  mt-6
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-[#142B49]
                "
              >
                Toca para abrir
              </motion.button>

              {/* CONTINUAR SIN MÚSICA */}

              <button
                type="button"
                disabled={abierto}
                onClick={() => iniciarExperiencia(false)}
                className="
                  mt-4
                  text-[10px]
                  text-[#817568]
                  transition-colors
                  hover:text-[#142B49]
                "
              >
                Abrir sin música
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ======================================
          CONTROLES FLOTANTES DE MÚSICA
      ====================================== */}

      <AnimatePresence>
        {!mostrarModal && (
          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -20,
            }}
            transition={{
              duration: 0.7,
              delay: 0.8,
            }}
            className="
              fixed
              left-4
              top-4
              z-[100]
              flex
              items-center
              gap-2
              sm:left-7
              sm:top-7
            "
          >
            {/* PLAY / PAUSA */}

            <button
              type="button"
              onClick={alternarReproduccion}
              aria-label={
                reproduciendo
                  ? "Pausar música"
                  : "Reproducir música"
              }
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-[#B59A60]
                bg-[#E8DFD0]
                text-[#142B49]
                shadow-sm
                transition-colors
                duration-300
                hover:bg-[#F5F2EB]
              "
            >
              {reproduciendo ? (
                <Pause size={17} strokeWidth={1.6} />
              ) : (
                <Play size={17} strokeWidth={1.6} />
              )}
            </button>

            {/* ACTIVAR / SILENCIAR */}

            <button
              type="button"
              onClick={alternarSilencio}
              aria-label={
                silenciado
                  ? "Activar sonido"
                  : "Silenciar música"
              }
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-[#B59A60]
                bg-[#E8DFD0]
                text-[#142B49]
                shadow-sm
                transition-colors
                duration-300
                hover:bg-[#F5F2EB]
              "
            >
              {silenciado ? (
                <VolumeX size={17} strokeWidth={1.6} />
              ) : (
                <Volume2 size={17} strokeWidth={1.6} />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}