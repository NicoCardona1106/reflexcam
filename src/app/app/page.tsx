import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "App ReflexCam Studio — Reflexcam Photography",
  description:
    "ReflexCam Studio, la app Android de Reflexcam: agenda sesiones, sigue el avance de tu proyecto y descarga tus fotos desde una galería privada.",
};

// APK alojada como release de GitHub (70 MB: fuera del repo y del despliegue).
const APK_URL =
  "https://github.com/NicoCardona1106/reflexcam/releases/download/app-v1.0.0/ReflexCam-Studio-1.0.0.apk";
const CODIGO_URL = "https://github.com/Juanes3324/App_reflexcamstudio_momento";
const APK_SHA256 =
  "E664E024B9F1EE2AE4276A736475A8B0C596555A21DB7423D559610E411023D4";

// Misma escala tipográfica que «Sobre mí» y «Contacto».
const ETIQUETA = "text-label-mono uppercase tracking-[0.3em] text-on-surface-variant";
const TITULO = "text-headline-md md:text-[30px] md:leading-tight font-medium text-primary";
const PARRAFO = "text-body-md text-on-surface-variant";
const BOTON = "text-label-mono uppercase tracking-[0.2em]";

const FUNCIONES = [
  {
    titulo: "Cuenta propia",
    texto:
      "Registro e ingreso con correo y contraseña, recuperación de clave y acceso según el rol: el cliente entra a su portal y el equipo al panel de administración.",
  },
  {
    titulo: "Agendar sesiones",
    texto:
      "El cliente elige el servicio, suma adicionales con su explicación, propone la fecha e indica la locación escribiendo la dirección o marcándola en el mapa.",
  },
  {
    titulo: "Seguimiento del proyecto",
    texto:
      "Cada proyecto avanza por ocho fases, de la solicitud a la entrega final, con su porcentaje de progreso y el historial de cambios a la vista del cliente.",
  },
  {
    titulo: "Galería privada",
    texto:
      "Cada negocio ve solo las fotos de sus proyectos; puede ampliarlas y descargarlas en el celular.",
  },
  {
    titulo: "Panel de administración",
    texto:
      "Gestión de servicios y precios, negocios, usuarios y roles, proyectos y fases, fotos de la galería y respuesta a las solicitudes con su cotización.",
  },
  {
    titulo: "Contacto directo",
    texto:
      "Botones de ayuda que abren el WhatsApp de Reflexcam desde el ingreso y desde el perfil.",
  },
];

// Para sumar capturas: dejar el WebP en public/app/ y agregar una línea aquí.
const CAPTURAS = [
  { src: "/app/animacion.webp", titulo: "Animación de inicio" },
  { src: "/app/ingreso.webp", titulo: "Ingreso al portal" },
  { src: "/app/registro.webp", titulo: "Crear cuenta" },
];

function Descarga({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export default function AppPage() {
  return (
    <div className="flex flex-col flex-1 bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Portada con la descarga */}
        <section className="border-b border-outline-variant/30 pt-16">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit-xl md:py-24 grid gap-unit-xl md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className={ETIQUETA}>Aplicación Android</p>
              <h1 className="text-headline-lg-mobile text-[40px] md:text-headline-xl md:text-[72px] text-primary uppercase mt-unit-sm leading-none">
                ReflexCam Studio
              </h1>
              <div className="h-px w-14 bg-primary/70 my-unit-lg" />
              <p className={`${PARRAFO} text-on-surface max-w-lg`}>
                La app de Reflexcam para nuestros clientes: agenda tu sesión,
                sigue cada etapa de tu proyecto y recibe tus fotos en una
                galería privada, todo desde el celular.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-unit-md mt-unit-lg">
                <a
                  href={APK_URL}
                  download
                  className={`group inline-flex items-center justify-center gap-unit-md self-start bg-accent-light text-background px-unit-lg py-unit-md rounded-full hover:bg-accent transition-colors duration-150 ${BOTON}`}
                >
                  <Descarga className="size-5" />
                  Descargar APK
                </a>
                <p className="text-label-mono text-on-surface-variant">
                  v1.0.0 · Android 7.0 o superior · 70 MB
                </p>
              </div>
            </div>
            <div className="relative mx-auto w-56 md:w-64 aspect-[600/1262] overflow-hidden rounded-[2rem] border border-outline-variant/60">
              <Image
                src="/app/ingreso.webp"
                alt="Pantalla de ingreso de ReflexCam Studio"
                fill
                priority
                sizes="256px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit-xl">
          {/* Propósito */}
          <section className="grid gap-unit-lg lg:grid-cols-[1fr_2fr]">
            <div>
              <p className={ETIQUETA}>Propósito</p>
              <h2 className={`${TITULO} mt-unit-md`}>
                Del primer mensaje a la entrega final, en un solo lugar
              </h2>
            </div>
            <div className={`space-y-unit-sm ${PARRAFO} lg:border-l lg:border-outline-variant/60 lg:pl-unit-lg`}>
              <p>
                Reservar una sesión, saber en qué va la edición y recibir el
                material solía repartirse entre chats, correos y enlaces
                sueltos. ReflexCam Studio lo reúne: el cliente solicita el
                servicio, ve el avance de su proyecto fase por fase y descarga
                sus fotos cuando están listas.
              </p>
              <p>
                Para el estudio es la herramienta de trabajo diaria: desde el
                panel de administración responde solicitudes, actualiza el
                progreso de cada proyecto y publica las galerías de cada
                cliente.
              </p>
            </div>
          </section>

          {/* Funciones */}
          <section className="mt-unit-xl">
            <div className="flex items-center gap-unit-lg">
              <h2 className={ETIQUETA}>Principales funcionalidades</h2>
              <div className="h-px flex-1 bg-outline-variant/60" />
            </div>
            <ul className="grid gap-unit-md sm:grid-cols-2 lg:grid-cols-3 mt-unit-lg">
              {FUNCIONES.map((f) => (
                <li
                  key={f.titulo}
                  className="border border-outline-variant/60 bg-surface-container-lowest px-unit-lg py-5"
                >
                  <h3 className="text-body-md font-medium text-primary">{f.titulo}</h3>
                  <p className={`${PARRAFO} mt-unit-sm`}>{f.texto}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Capturas */}
          <section className="mt-unit-xl">
            <div className="flex items-center gap-unit-lg">
              <h2 className={ETIQUETA}>Capturas</h2>
              <div className="h-px flex-1 bg-outline-variant/60" />
            </div>
            <ul className="flex gap-unit-md overflow-x-auto snap-x snap-mandatory pb-unit-sm mt-unit-lg sm:grid sm:grid-cols-3 sm:overflow-visible">
              {CAPTURAS.map((c) => (
                <li key={c.src} className="snap-start shrink-0 w-[70%] sm:w-auto">
                  <div className="relative mx-auto max-w-64 aspect-[600/1262] overflow-hidden rounded-[2rem] border border-outline-variant/60">
                    <Image
                      src={c.src}
                      alt={`ReflexCam Studio: ${c.titulo}`}
                      fill
                      sizes="(min-width: 640px) 256px, 70vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-label-mono text-on-surface-variant text-center mt-unit-sm">
                    {c.titulo}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Descarga e instalación */}
          <section className="mt-unit-xl border border-outline-variant/40 bg-surface-container-lowest px-unit-lg py-unit-lg md:py-10 grid gap-unit-lg md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className={ETIQUETA}>Descarga</p>
              <p className={`${TITULO} mt-unit-sm`}>Instala ReflexCam Studio en tu Android</p>
              <ol className={`${PARRAFO} mt-unit-md list-decimal pl-5 space-y-1`}>
                <li>Descarga el archivo APK desde tu celular.</li>
                <li>Ábrelo y, si Android lo pide, permite instalar apps de este origen.</li>
                <li>Crea tu cuenta con el nombre de tu negocio; Reflexcam la verifica y la activa.</li>
              </ol>
              <p className="text-[11px] text-outline mt-unit-md break-all">
                SHA-256: {APK_SHA256}
              </p>
            </div>
            <div className="flex flex-col gap-unit-sm md:items-end">
              <a
                href={APK_URL}
                download
                className={`group inline-flex items-center justify-center gap-unit-md border border-primary/70 text-primary px-unit-lg py-unit-md hover:bg-primary hover:text-background transition-colors duration-150 ${BOTON}`}
              >
                <Descarga className="size-5" />
                Descargar APK
              </a>
              <a
                href={CODIGO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label-mono text-on-surface-variant underline hover:text-primary transition-colors duration-150"
              >
                Ver el código en GitHub
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
