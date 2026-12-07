import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ==========================================
// FOTOGRAFÍAS
// ==========================================

const images = [
  "/Carrusel01vv.jpeg",
  "/Carrusel02.jpeg",
  "/Carrusel03.jpeg",
  "/Carrusel04.jpeg",
  "/Carrusel05.png",
  "/Carrusel06.jpg",
];

// ==========================================
// COMPONENTE CARRUSEL
// ==========================================

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);

  // ==========================================
  // CAMBIO AUTOMÁTICO
  // ==========================================

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => {
        return (prevIndex + 1) % images.length;
      });
    }, 4000);

    return () => clearInterval(intervalId);
  }, [index]);

  // ==========================================
  // NAVEGACIÓN MANUAL
  // ==========================================

  const nextImage = () => {
    setIndex((prevIndex) => {
      return (prevIndex + 1) % images.length;
    });
  };

  const prevImage = () => {
    setIndex((prevIndex) => {
      return (
        (prevIndex - 1 + images.length) %
        images.length
      );
    });
  };

  // ==========================================
  // DESLIZAMIENTO TÁCTIL
  // ==========================================

  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;

    const distance = touchStart.current - touchEnd;

    if (distance > 50) {
      nextImage();
    }

    if (distance < -50) {
      prevImage();
    }

    touchStart.current = null;
  };

  return (
    <section
      aria-label="Galería de Brenda y Ángel"
      className="
        flex
        w-full
        flex-col
        items-center
        bg-[#F5F2EB]
      "
    >
      {/* ======================================
          CONTENEDOR DE FOTOGRAFÍAS
      ====================================== */}

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        className="
          relative
          mx-auto
          h-[clamp(320px,110vw,480px)]
          w-full
          max-w-[520px]
          touch-pan-y
          overflow-hidden
          bg-[#F5F2EB]
          sm:h-[540px]
          md:h-[600px]
          lg:h-[650px]
        "
      >
        {/* ======================================
            DESPLAZAMIENTO DE IMÁGENES
        ====================================== */}

        <div
          className="
            flex
            h-full
            w-full
            transition-transform
            duration-700
            ease-in-out
          "
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="
                flex
                h-full
                w-full
                shrink-0
                items-center
                justify-center
                overflow-hidden
                bg-[#F5F2EB]
              "
            >
              <img
                src={src}
                alt={`Recuerdo de Brenda y Ángel ${i + 1}`}
                draggable={false}
                loading={i === 0 ? "eager" : "lazy"}
                className="
                  h-full
                  w-full
                  select-none
                  object-contain
                  object-center
                "
              />
            </div>
          ))}
        </div>

        {/* ======================================
            FLECHA IZQUIERDA
        ====================================== */}

        <button
          type="button"
          onClick={prevImage}
          aria-label="Fotografía anterior"
          className="
            absolute
            left-2
            top-1/2
            z-20
            flex
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#B59A60]
            bg-[#F5F2EB]
            text-[#344B60]
            transition-colors
            duration-300
            hover:bg-[#344B60]
            hover:text-[#F5F2EB]
            sm:left-4
            sm:h-11
            sm:w-11
          "
        >
          <ChevronLeft
            size={22}
            strokeWidth={1.3}
          />
        </button>

        {/* ======================================
            FLECHA DERECHA
        ====================================== */}

        <button
          type="button"
          onClick={nextImage}
          aria-label="Siguiente fotografía"
          className="
            absolute
            right-2
            top-1/2
            z-20
            flex
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#B59A60]
            bg-[#F5F2EB]
            text-[#344B60]
            transition-colors
            duration-300
            hover:bg-[#344B60]
            hover:text-[#F5F2EB]
            sm:right-4
            sm:h-11
            sm:w-11
          "
        >
          <ChevronRight
            size={22}
            strokeWidth={1.3}
          />
        </button>
      </div>

      {/* ======================================
          INDICADORES DORADOS Y AZULES
      ====================================== */}

      <div
        className="
          mt-5
          flex
          items-center
          justify-center
          gap-3
          pb-2
          sm:mt-6
        "
      >
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ver fotografía ${i + 1}`}
            aria-current={index === i ? "true" : undefined}
            className="
              flex
              h-6
              w-6
              items-center
              justify-center
            "
          >
            <span
              className={`
                block
                h-[7px]
                w-[7px]
                rotate-45
                transition-all
                duration-300
                ${
                  index === i
                    ? "scale-125 bg-[#B59A60]"
                    : "bg-[#87A9C4]"
                }
              `}
            />
          </button>
        ))}
      </div>

      {/* ======================================
          NUMERACIÓN DE FOTOGRAFÍAS
      ====================================== */}

      <div
        className="
          mt-1
          flex
          items-center
          justify-center
          gap-3
          pb-3
          text-[#344B60]
        "
        style={{
          fontFamily: "'Cormorant Garamond', serif",
        }}
      >
        <span className="h-px w-6 bg-[#B59A60]" />

        <span className="text-sm tracking-[0.2em]">
          {String(index + 1).padStart(2, "0")}
          {" / "}
          {String(images.length).padStart(2, "0")}
        </span>

        <span className="h-px w-6 bg-[#B59A60]" />
      </div>
    </section>
  );
}