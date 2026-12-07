import React from "react";
import { motion } from "framer-motion";
import {
  Church,
  Wine,
  Clock3,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN DEL EVENTO
// ==========================================

const EVENTO = {
  diaSemana: "Sábado",
  dia: "26",
  mes: "Diciembre",
  anio: "2026",

  ceremonia: {
    titulo: "Ceremonia religiosa",
    lugar: "Parroquia San Rafael Guizar y Valencia",
    hora: "1:00 p. m.",
    direccion: "Ojite Rancho Nuevo, Veracruz.",
    padrinos: [
      "Fabrian Juárez García",
      "Gabriela Cruz Francisco",
    ],
    mapa: "https://maps.app.goo.gl/8KoRsCgrsQcYyvo86",
  },

  recepcion: {
    titulo: "Recepción",
    lugar: "Salón de Eventos La Finca",
    hora: "3:00 p. m.",
    direccion:
      "Acceso a Casa Bella, Col. Alto Lucero, Tuxpan, Veracruz.",
    mapa: "https://maps.app.goo.gl/SBYUzEb6Eqpyfbm98",
  },
};

// ==========================================
// PALETA BEIGE, AZUL MARINO Y DORADO
// ==========================================

const COLORES = {
  beige: "#E8DFD0",
  perla: "#F5F2EB",
  azulProfundo: "#142B49",
  dorado: "#B59A60",
  doradoClaro: "#B59A60",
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

function Divisor({ claro = false }) {
  const color = claro
    ? COLORES.doradoClaro
    : COLORES.dorado;

  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3"
    >
      <span
        className="h-px w-12 sm:w-20"
        style={{ backgroundColor: color }}
      />

      <span
        className="h-[7px] w-[7px] rotate-45"
        style={{ backgroundColor: color }}
      />

      <span
        className="h-px w-12 sm:w-20"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

// ==========================================
// ESQUINAS ORNAMENTALES
// ==========================================

function Esquina({
  className = "",
  claro = false,
}) {
  const color = claro
    ? COLORES.doradoClaro
    : COLORES.dorado;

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
        stroke={color}
        strokeWidth="1.3"
      />

      <path
        d="M9 43 V9 H43"
        stroke={color}
        strokeWidth="0.8"
      />

      <path
        d="M2 25 Q25 25 25 2"
        stroke={color}
        strokeWidth="1.1"
      />

      <path
        d="M9 19 Q19 19 19 9"
        stroke={color}
        strokeWidth="0.8"
      />

      <rect
        x="29"
        y="5"
        width="5"
        height="5"
        transform="rotate(45 31.5 7.5)"
        fill={color}
      />

      <rect
        x="5"
        y="29"
        width="5"
        height="5"
        transform="rotate(45 7.5 31.5)"
        fill={color}
      />
    </svg>
  );
}

// ==========================================
// TARJETA DE UBICACIÓN
// ==========================================

function TarjetaEvento({
  datos,
  Icono,
  index = 0,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        relative
        flex
        h-full
        flex-col
        items-center
        border
        border-[#B59A60]
        bg-[#F5F2EB]
        px-6
        py-10
        text-center
        sm:px-10
        sm:py-12
      "
    >
      {/* MARCO INTERIOR */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-2
          border
          border-[#B59A60]
        "
      />

      {/* ICONO PRINCIPAL */}

      <div
        className="
          relative
          flex
          h-16
          w-16
          items-center
          justify-center
          text-[#B59A60]
          sm:h-20
          sm:w-20
        "
      >
        <Icono
          size={46}
          strokeWidth={1.1}
        />
      </div>

      {/* TIPO DE EVENTO */}

      <p
        className="
          mt-4
          text-[10px]
          font-medium
          uppercase
          tracking-[0.25em]
          text-[#92783F]
          sm:text-[11px]
        "
        style={{
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        {datos.titulo}
      </p>

      {/* NOMBRE DEL LUGAR */}

      <h3
        className="
          mt-4
          max-w-[380px]
          text-[30px]
          font-medium
          leading-[1.1]
          text-[#142B49]
          sm:text-[36px]
        "
      >
        {datos.lugar}
      </h3>

      {/* DIVISOR */}

      <div className="mt-6">
        <Divisor />
      </div>

      {/* HORA */}

      <div
        className="
          mt-6
          flex
          items-center
          justify-center
          gap-3
        "
      >
        <Clock3
          size={19}
          strokeWidth={1.4}
          className="text-[#B59A60]"
        />

        <p
          className="
            text-[28px]
            font-medium
            leading-none
            text-[#142B49]
            sm:text-[32px]
          "
        >
          {datos.hora}
        </p>
      </div>

      {/* DIRECCIÓN */}

      <div
        className="
          mt-6
          flex
          flex-col
          items-center
          gap-2
        "
      >
        <MapPin
          size={19}
          strokeWidth={1.4}
          className="text-[#B59A60]"
        />

        <p
          className="
            max-w-[290px]
            text-[18px]
            leading-snug
            text-[#142B49]
            sm:text-[20px]
          "
        >
          {datos.direccion}
        </p>
      </div>

      {/* PADRINOS DE VELACIÓN */}

      {datos.padrinos && (
        <div
          className="
            mt-7
            w-full
            border-t
            border-[#B59A60]
            pt-6
          "
        >
          <p
            className="
              text-[21px]
              italic
              text-[#92783F]
              sm:text-[23px]
            "
          >
            Padrinos de velación
          </p>

          <div
            className="
              mt-3
              flex
              flex-col
              items-center
              gap-1
            "
          >
            <p
              className="
                text-[22px]
                font-medium
                leading-tight
                text-[#142B49]
                sm:text-[25px]
              "
            >
              {datos.padrinos[0]}
            </p>

            <span
              className="
                text-xl
                italic
                text-[#B59A60]
              "
            >
              y
            </span>

            <p
              className="
                text-[22px]
                font-medium
                leading-tight
                text-[#142B49]
                sm:text-[25px]
              "
            >
              {datos.padrinos[1]}
            </p>
          </div>
        </div>
      )}

      {/* ESPACIO PARA ALINEAR BOTONES */}

      <div className="flex-1" />

      {/* BOTÓN DE UBICACIÓN */}

      <a
        href={datos.mapa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ubicación de ${datos.lugar}`}
        className="
          group
          relative
          mt-9
          inline-flex
          min-h-[46px]
          items-center
          justify-center
          gap-3
          border
          border-[#B59A60]
          bg-[#142B49]
          px-6
          py-3.5
          text-[10px]
          font-medium
          uppercase
          tracking-[0.2em]
          text-white
          transition-colors
          duration-300
          hover:bg-[#203D60]
          sm:px-8
        "
        style={{
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        Ver ubicación

        <ArrowUpRight
          size={16}
          strokeWidth={1.5}
          className="
            text-[#E8D19A]
            transition-transform
            duration-300
            group-hover:translate-x-0.5
            group-hover:-translate-y-0.5
          "
        />
      </a>
    </motion.article>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function DireccionEvento() {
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
        {/* ESQUINAS DORADAS */}

        <Esquina
          claro
          className="left-1 top-1"
        />

        <Esquina
          claro
          className="right-1 top-1 rotate-90"
        />

        <Esquina
          claro
          className="bottom-1 right-1 rotate-180"
        />

        <Esquina
          claro
          className="bottom-1 left-1 -rotate-90"
        />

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
            Nuestro gran día
          </p>

          {/* TÍTULO */}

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
            ¿Cuándo y dónde?
          </h2>

          <div className="mt-6">
            <Divisor claro />
          </div>
        </motion.div>

        {/* ======================================
            FECHA DEL EVENTO
        ====================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mt-9
            flex
            flex-col
            items-center
            text-center
            sm:mt-12
          "
        >
          {/* DÍA DE LA SEMANA */}

          <p
            className="
              text-[12px]
              font-medium
              uppercase
              tracking-[0.4em]
              text-[#142B49]
              sm:text-[14px]
            "
            style={{
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            {EVENTO.diaSemana}
          </p>

          {/* NÚMERO DEL DÍA */}

          <div
            className="
              mt-2
              flex
              items-center
              justify-center
              gap-5
              sm:gap-8
            "
          >
            <span
              className="
                h-px
                w-10
                bg-[#B59A60]
                sm:w-24
              "
            />

            <p
              className="
                text-[105px]
                font-normal
                leading-none
                text-[#142B49]
                sm:text-[125px]
                md:text-[145px]
              "
            >
              {EVENTO.dia}
            </p>

            <span
              className="
                h-px
                w-10
                bg-[#B59A60]
                sm:w-24
              "
            />
          </div>

          {/* MES */}

          <p
            className="
              mt-2
              text-[20px]
              font-medium
              uppercase
              tracking-[0.3em]
              text-[#142B49]
              sm:text-[25px]
            "
          >
            {EVENTO.mes}
          </p>

          {/* AÑO */}

          <p
            className="
              mt-2
              text-[26px]
              tracking-[0.25em]
              text-[#142B49]
              sm:text-[32px]
            "
          >
            {EVENTO.anio}
          </p>

          {/* FRASE INTRODUCTORIA */}

          <p
            className="
              mx-auto
              mt-7
              max-w-lg
              px-2
              text-[21px]
              italic
              leading-relaxed
              text-[#142B49]
              sm:text-[24px]
            "
          >
            Tenemos el honor de invitarlos a celebrar
            nuestro enlace nupcial.
          </p>
        </motion.div>

        {/* ======================================
            UBICACIONES DEL EVENTO
        ====================================== */}

        <div
          className="
            mt-10
            grid
            grid-cols-1
            items-stretch
            gap-6
            sm:mt-12
            md:grid-cols-2
            md:gap-8
          "
        >
          {/* CEREMONIA RELIGIOSA */}

          <TarjetaEvento
            datos={EVENTO.ceremonia}
            Icono={Church}
            index={0}
          />

          {/* RECEPCIÓN */}

          <TarjetaEvento
            datos={EVENTO.recepcion}
            Icono={Wine}
            index={1}
          />
        </div>

        {/* ORNAMENTO FINAL */}

        <div className="mt-10 sm:mt-12">
          <Divisor claro />
        </div>
      </div>
    </section>
  );
}