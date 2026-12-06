import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronDown,
  HeartHandshake,
  MessageSquareText,
  MessageCircle,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN DE WHATSAPP
// ==========================================

const WHATSAPP = "528443206461";

// ==========================================
// ANIMACIONES
// ==========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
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
      className={`pointer-events-none absolute h-10 w-10 sm:h-14 sm:w-14 ${className}`}
    >
      <path
        d="M2 58 V2 H58"
        stroke="#B59A60"
        strokeWidth="1.3"
      />

      <path
        d="M9 43 V9 H43"
        stroke="#B59A60"
        strokeWidth="0.8"
      />

      <path
        d="M2 25 Q25 25 25 2"
        stroke="#B59A60"
        strokeWidth="1.1"
      />

      <path
        d="M9 19 Q19 19 19 9"
        stroke="#B59A60"
        strokeWidth="0.8"
      />

      <rect
        x="29"
        y="5"
        width="5"
        height="5"
        transform="rotate(45 31.5 7.5)"
        fill="#B59A60"
      />

      <rect
        x="5"
        y="29"
        width="5"
        height="5"
        transform="rotate(45 7.5 31.5)"
        fill="#B59A60"
      />
    </svg>
  );
}

// ==========================================
// DIVISOR DORADO
// ==========================================

function Divisor({ pequeno = false }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={`h-px bg-[#B59A60] ${
          pequeno ? "w-8" : "w-14 sm:w-24"
        }`}
      />

      <span className="h-[7px] w-[7px] rotate-45 bg-[#B59A60]" />

      <span
        className={`h-px bg-[#B59A60] ${
          pequeno ? "w-8" : "w-14 sm:w-24"
        }`}
      />
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Confirmacion() {
  const [nombreInvitado, setNombreInvitado] = useState("");
  const [mensajeInvitado, setMensajeInvitado] = useState("");
  const [asistencia, setAsistencia] = useState("");
  const [invitados, setInvitados] = useState(1);
  const [error, setError] = useState("");

  // ==========================================
  // SELECCIONAR ASISTENCIA
  // ==========================================

  const seleccionarAsistencia = (opcion) => {
    setAsistencia(opcion);
    setError("");
  };

  // ==========================================
  // ENVIAR CONFIRMACIÓN POR WHATSAPP
  // ==========================================

  const enviarConfirmacion = (event) => {
    event.preventDefault();

    if (!nombreInvitado.trim()) {
      setError("Por favor, escribe tu nombre y apellido.");
      return;
    }

    if (!asistencia) {
      setError("Selecciona una opción de asistencia.");
      return;
    }

    if (
      asistencia === "Sí asistiré" &&
      (!Number.isInteger(invitados) || invitados < 1)
    ) {
      setError("Selecciona un número válido de invitados.");
      return;
    }

    setError("");

    const totalInvitados =
      asistencia === "Sí asistiré" ? invitados : 0;

    const mensaje = [
      "¡Hola Brenda y Ángel! 🤍",
      "",
      "*CONFIRMACIÓN DE ASISTENCIA*",
      "*Boda Brenda & Ángel*",
      "26 de diciembre de 2026",
      "",
      `*Nombre:* ${nombreInvitado.trim()}`,
      `*Asistencia:* ${asistencia}`,
      `*Número de personas:* ${totalInvitados}`,
      "",
      "*Mensaje para los novios:*",
      mensajeInvitado.trim() || "Sin mensaje adicional.",
      "",
      "¡Muchas gracias por la invitación!",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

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
      {/* MARCO PRINCIPAL */}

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
          className="pointer-events-none absolute inset-[5px] border border-[#B59A60]/50"
        />

        {/* ESQUINAS DECORATIVAS */}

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
          className="relative mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          {/* ICONO PRINCIPAL */}

          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B59A60] text-[#B59A60]">
            <HeartHandshake
              size={30}
              strokeWidth={1.2}
            />
          </div>

          <p
            className="mt-6 text-[9px] font-medium uppercase tracking-[0.3em] text-[#344B60] sm:text-[11px]"
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Nos encantará contar contigo
          </p>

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
            Confirma tu asistencia
          </h2>

          <div className="mt-6">
            <Divisor />
          </div>

          <p className="mt-6 max-w-xl text-lg italic leading-relaxed text-[#344B60] sm:text-xl md:text-2xl">
            Ayúdanos a preparar cada detalle confirmando
            tu asistencia.
          </p>
        </motion.div>

        {/* ======================================
            FORMULARIO
        ====================================== */}

        <motion.form
          onSubmit={enviarConfirmacion}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9 }}
          className="
            relative
            mx-auto
            mt-10
            w-full
            max-w-3xl
            border
            border-[#B59A60]
            bg-[#F5F2EB]
            px-5
            py-10
            sm:mt-14
            sm:px-10
            sm:py-14
            md:px-14
          "
        >
          {/* MARCO INTERIOR */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] border border-[#B59A60]/50"
          />

          <div className="relative z-10">

            {/* ==================================
                NOMBRE DEL INVITADO
            ================================== */}

            <div>
              <label
                htmlFor="nombre-invitado"
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#344B60]"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                Nombre y apellido
              </label>

              <div className="relative mt-3">
                <UserRound
                  size={19}
                  strokeWidth={1.4}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B59A60]"
                />

                <input
                  id="nombre-invitado"
                  type="text"
                  autoComplete="name"
                  placeholder="Escribe tu nombre"
                  value={nombreInvitado}
                  maxLength={60}
                  onChange={(event) => {
                    setNombreInvitado(event.target.value);
                    setError("");
                  }}
                  className="
                    w-full
                    border
                    border-[#B59A60]/70
                    bg-white
                    py-4
                    pl-12
                    pr-4
                    text-xl
                    text-[#344B60]
                    outline-none
                    transition-colors
                    placeholder:text-[#344B60]/50
                    focus:border-[#344B60]
                  "
                />
              </div>
            </div>

            {/* ==================================
                ASISTENCIA
            ================================== */}

            <fieldset className="mt-8">
              <legend
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#344B60]"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                ¿Podrás acompañarnos?
              </legend>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                {[
                  {
                    titulo: "Sí asistiré",
                    descripcion: "Será un gusto acompañarlos",
                    icon: Check,
                  },
                  {
                    titulo: "No podré asistir",
                    descripcion: "Estaré presente de corazón",
                    icon: X,
                  },
                ].map((opcion) => {
                  const Icon = opcion.icon;
                  const seleccionado =
                    asistencia === opcion.titulo;

                  return (
                    <button
                      key={opcion.titulo}
                      type="button"
                      aria-pressed={seleccionado}
                      onClick={() =>
                        seleccionarAsistencia(opcion.titulo)
                      }
                      className={`
                        flex
                        min-h-[85px]
                        items-center
                        gap-3
                        border
                        border-[#B59A60]
                        px-4
                        py-4
                        text-left
                        text-[#344B60]
                        transition-colors
                        duration-300
                        ${
                          seleccionado
                            ? "bg-[#87A9C4]"
                            : "bg-white hover:bg-[#E3EBF1]"
                        }
                      `}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B59A60]">
                        <Icon
                          size={19}
                          strokeWidth={1.4}
                        />
                      </span>

                      <span>
                        <span className="block text-xl font-medium">
                          {opcion.titulo}
                        </span>

                        <span className="mt-1 block text-sm leading-tight">
                          {opcion.descripcion}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* ==================================
                NÚMERO DE INVITADOS
            ================================== */}

            <AnimatePresence>
              {asistencia === "Sí asistiré" && (
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                  }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="pt-8">
                    <label
                      htmlFor="numero-invitados"
                      className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#344B60]"
                      style={{
                        fontFamily:
                          "'Montserrat', sans-serif",
                      }}
                    >
                      Número de invitados
                    </label>

                    <div className="relative mt-3">
                      <UsersRound
                        size={19}
                        strokeWidth={1.4}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B59A60]"
                      />

                      <select
                        id="numero-invitados"
                        value={invitados}
                        onChange={(event) =>
                          setInvitados(
                            Number(event.target.value)
                          )
                        }
                        className="
                          w-full
                          appearance-none
                          border
                          border-[#B59A60]/70
                          bg-white
                          py-4
                          pl-12
                          pr-12
                          text-xl
                          text-[#344B60]
                          outline-none
                          focus:border-[#344B60]
                        "
                      >
                        {[1, 2, 3, 4, 5, 6].map(
                          (cantidad) => (
                            <option
                              key={cantidad}
                              value={cantidad}
                            >
                              {cantidad}{" "}
                              {cantidad === 1
                                ? "persona"
                                : "personas"}
                            </option>
                          )
                        )}
                      </select>

                      <ChevronDown
                        size={18}
                        strokeWidth={1.4}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#344B60]"
                      />
                    </div>

                    <p className="mt-2 text-sm italic text-[#344B60]">
                      Inclúyete en el número total de personas.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ==================================
                MENSAJE PARA LOS NOVIOS
            ================================== */}

            <div className="mt-8">
              <label
                htmlFor="mensaje-invitado"
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#344B60]"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                Mensaje para los novios
              </label>

              <div className="relative mt-3">
                <MessageSquareText
                  size={19}
                  strokeWidth={1.4}
                  className="pointer-events-none absolute left-4 top-5 text-[#B59A60]"
                />

                <textarea
                  id="mensaje-invitado"
                  placeholder="Escribe un mensaje especial (opcional)"
                  value={mensajeInvitado}
                  maxLength={300}
                  onChange={(event) =>
                    setMensajeInvitado(event.target.value)
                  }
                  rows={4}
                  className="
                    w-full
                    resize-none
                    border
                    border-[#B59A60]/70
                    bg-white
                    py-4
                    pl-12
                    pr-4
                    text-lg
                    leading-relaxed
                    text-[#344B60]
                    outline-none
                    placeholder:text-[#344B60]/50
                    focus:border-[#344B60]
                  "
                />
              </div>

              <p className="mt-2 text-right text-xs text-[#344B60]/70">
                {mensajeInvitado.length}/300
              </p>
            </div>

            {/* ==================================
                MENSAJE DE ERROR
            ================================== */}

            <AnimatePresence>
              {error && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-center justify-center gap-2 text-center text-base text-[#A34F4F]"
                >
                  <X size={17} />
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* ==================================
                BOTÓN WHATSAPP
            ================================== */}

            <button
              type="submit"
              className="
                group
                mx-auto
                mt-8
                flex
                min-h-[56px]
                w-full
                max-w-md
                items-center
                justify-center
                gap-3
                border
                border-[#B59A60]
                bg-[#344B60]
                px-4
                py-4
                text-[10px]
                font-medium
                uppercase
                tracking-[0.15em]
                text-[#F5F2EB]
                transition-colors
                duration-300
                hover:bg-[#87A9C4]
                hover:text-[#344B60]
                sm:text-[11px]
                sm:tracking-[0.2em]
              "
              style={{
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              <MessageCircle
                size={21}
                strokeWidth={1.5}
              />

              Confirmar por WhatsApp
            </button>

            {/* INSTRUCCIÓN */}

            <p className="mx-auto mt-4 max-w-sm text-center text-base leading-relaxed text-[#344B60]">
              Se abrirá WhatsApp con tu confirmación.
              Solo tendrás que presionar enviar.
            </p>

            <p className="mx-auto mt-6 max-w-sm text-center text-lg italic leading-relaxed text-[#344B60]">
              Tu confirmación nos ayudará a preparar
              cada detalle con mucho cariño.
            </p>
          </div>
        </motion.form>

        {/* ======================================
            CIERRE DE LA SECCIÓN
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto mt-10 flex flex-col items-center text-center"
        >
          <Divisor pequeno />

          <div
            className="mt-6 text-[48px] leading-none text-[#B59A60] sm:text-[58px]"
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