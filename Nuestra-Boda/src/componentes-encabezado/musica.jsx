import React, { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  Pause,
  Play,
} from "lucide-react";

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

const COLORES = {
  azul: "#87A9C4",
  perla: "#F5F2EB",
  dorado: "#B59A60",
  doradoClaro: "#E8D19A",
  azulProfundo: "#344B60",
};

// ==========================================
// COMPONENTE MÚSICA
// ==========================================

export default function Musica({ onContinuar }) {
  const audioRef = useRef(null);

  const [mostrarModal, setMostrarModal] = useState(true);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [silenciado, setSilenciado] = useState(false);

  // ==========================================
  // BLOQUEAR SCROLL DURANTE LA BIENVENIDA
  // ==========================================

  useEffect(() => {
    if (!mostrarModal) return;

    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [mostrarModal]);

  // ==========================================
  // INICIAR EXPERIENCIA
  // ==========================================

  const iniciarExperiencia = async (conSonido) => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = CONFIG_MUSICA.volumen;
      audio.muted = !conSonido;

      setSilenciado(!conSonido);

      if (conSonido) {
        try {
          await audio.play();
          setReproduciendo(true);
        } catch (error) {
          console.warn(
            "No fue posible reproducir el audio:",
            error
          );

          setReproduciendo(false);
        }
      } else {
        audio.pause();
        audio.currentTime = 0;
        setReproduciendo(false);
      }
    }

    setMostrarModal(false);
    onContinuar?.();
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
        console.warn(
          "No fue posible reproducir el audio:",
          error
        );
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

    const nuevoEstado = !audio.muted;

    audio.muted = nuevoEstado;
    setSilenciado(nuevoEstado);
  };

  return (
    <>
      {/* AUDIO INDEPENDIENTE */}

      <audio
        ref={audioRef}
        loop
        preload="auto"
        src={CONFIG_MUSICA.cancion}
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
      />

      {/* ======================================
          PANTALLA DE BIENVENIDA
      ====================================== */}

      <AnimatePresence>
        {mostrarModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 1.1,
              ease: [0.65, 0, 0.35, 1],
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Bienvenida a la boda de ${CONFIG_MUSICA.nombres}`}
            className="
              fixed inset-0
              z-[9999]
              flex items-center justify-center
              overflow-hidden
              bg-[#87A9C4]
              px-5 py-5
              sm:px-10
            "
          >
            {/* MARCO DORADO ORNAMENTAL */}

            <div
              className="
                pointer-events-none
                absolute inset-4
                sm:inset-7
              "
              aria-hidden="true"
            >
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 700"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="
                    M 28 2
                    H 372
                    Q 372 28 398 28
                    V 672
                    Q 372 672 372 698
                    H 28
                    Q 28 672 2 672
                    V 28
                    Q 28 28 28 2
                    Z
                  "
                  stroke={COLORES.doradoClaro}
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* CONTENIDO PRINCIPAL */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15,
              }}
              className="
                relative z-10
                flex w-full max-w-[650px]
                flex-col items-center
                px-5
                text-center
              "
            >
              {/* SUBTÍTULO */}

              <p
                className="
                  font-serif
                  text-[12px]
                  uppercase
                  tracking-[0.45em]
                  text-white
                  sm:text-[15px]
                "
              >
                Nuestra boda
              </p>

              {/* INICIALES */}

              <div
                className="
                  mt-6
                  flex items-center justify-center
                  gap-3
                  leading-none
                  text-white
                  sm:mt-9 sm:gap-5
                "
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                }}
              >
                <span
                  className="
                    text-[clamp(80px,24vw,155px)]
                  "
                >
                  {CONFIG_MUSICA.inicialNovia}
                </span>

                <span
                  className="
                    text-[clamp(38px,10vw,70px)]
                  "
                >
                  &
                </span>

                <span
                  className="
                    text-[clamp(80px,24vw,155px)]
                  "
                >
                  {CONFIG_MUSICA.inicialNovio}
                </span>
              </div>

              {/* REPRODUCTOR CENTRAL */}

              <div
                className="
                  mt-8
                  flex w-full
                  items-center justify-center
                  gap-4
                  sm:mt-10 sm:gap-7
                "
              >
                {/* LÍNEA IZQUIERDA */}

                <div
                  className="
                    h-px w-12
                    bg-[#E8D19A]
                    sm:w-24
                  "
                />

                {/* BOTÓN PLAY */}

                <motion.button
                  type="button"
                  onClick={() => iniciarExperiencia(true)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Reproducir música y entrar"
                  className="
                    flex h-[76px] w-[76px]
                    shrink-0
                    items-center justify-center
                    rounded-full
                    border-[3px] border-[#E8D19A]
                    bg-[#344B60]
                    text-[#E8D19A]
                    transition-colors duration-300
                    hover:bg-[#405D75]
                    sm:h-[88px] sm:w-[88px]
                  "
                >
                  <Play
                    size={31}
                    fill="currentColor"
                    strokeWidth={1}
                    className="ml-1"
                  />
                </motion.button>

                {/* LÍNEA DERECHA */}

                <div
                  className="
                    h-px w-12
                    bg-[#E8D19A]
                    sm:w-24
                  "
                />
              </div>

              {/* BOTÓN ENTRAR */}

              <motion.button
                type="button"
                onClick={() => iniciarExperiencia(true)}
                whileTap={{ scale: 0.97 }}
                className="
                  mt-9
                  w-[210px]
                  rounded-full
                  border border-[#F5F2EB]
                  bg-[#F5F2EB]
                  px-8 py-3
                  font-serif
                  text-[13px]
                  uppercase
                  tracking-[0.3em]
                  text-[#344B60]
                  transition-colors duration-300
                  hover:bg-[#E8D19A]
                  sm:mt-11 sm:w-[250px]
                  sm:py-4 sm:text-[15px]
                "
              >
                Entrar
              </motion.button>

              {/* CONTINUAR SIN MÚSICA */}

              <button
                type="button"
                onClick={() => iniciarExperiencia(false)}
                className="
                  mt-5
                  text-[10px]
                  tracking-[0.08em]
                  text-white
                  transition-colors duration-300
                  hover:text-[#F5F2EB]
                  sm:text-xs
                "
              >
                Continuar sin música
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================
          CONTROLES FLOTANTES
      ====================================== */}

      <AnimatePresence>
        {!mostrarModal && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.7 }}
            className="
              fixed left-4 top-4
              z-[100]
              flex items-center gap-2
              sm:left-7 sm:top-7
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
                flex h-11 w-11
                items-center justify-center
                rounded-full
                border border-[#B59A60]
                bg-[#F5F2EB]
                text-[#344B60]
                transition-colors duration-300
                hover:bg-[#E8D19A]
              "
            >
              {reproduciendo ? (
                <Pause size={17} strokeWidth={1.6} />
              ) : (
                <Play size={17} strokeWidth={1.6} />
              )}
            </button>

            {/* SILENCIAR / ACTIVAR */}

            <button
              type="button"
              onClick={alternarSilencio}
              aria-label={
                silenciado
                  ? "Activar sonido"
                  : "Silenciar música"
              }
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-full
                border border-[#B59A60]
                bg-[#F5F2EB]
                text-[#344B60]
                transition-colors duration-300
                hover:bg-[#E8D19A]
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