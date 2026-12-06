import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioContacto from "@/components/FormularioContacto";
import { CORREO, INSTAGRAM_URL, TIKTOK_URL, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contáctame — Reflexcam Photography",
  description:
    "Escríbele a Reflexcam Photography por WhatsApp, correo o redes para cotizar fotografía, video o diseño en Pereira.",
};

// Misma escala tipográfica que «Sobre mí».
const ETIQUETA = "text-label-mono uppercase tracking-[0.3em] text-on-surface-variant";
const TITULO = "text-headline-md md:text-[30px] md:leading-tight font-medium text-primary";
const PARRAFO = "text-body-md text-on-surface-variant";

const CANALES = [
  { nombre: "WhatsApp", valor: "+57 321 662 1901", href: WHATSAPP_URL, externo: true },
  { nombre: "Correo", valor: CORREO, href: `mailto:${CORREO}`, externo: false },
  { nombre: "Instagram", valor: "@Reflexcam01_", href: INSTAGRAM_URL, externo: true },
  { nombre: "TikTok", valor: "@reflexcam01", href: TIKTOK_URL, externo: true },
];

export default function ContactoPage() {
  return (
    <div className="flex flex-col flex-1 bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Portada */}
        <section className="relative overflow-hidden border-b border-outline-variant/30 pt-16">
          <div className="absolute inset-x-0 top-16 bottom-0 hidden md:block md:left-auto md:w-1/2">
            <Image
              src="/equipo/nikond5600.webp"
              alt=""
              fill
              priority
              sizes="50vw"
              className="object-contain object-right grayscale opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
          </div>

          <div className="relative max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit-xl md:py-24">
            <p className={ETIQUETA}>Hablemos</p>
            <h1 className="text-[44px] leading-tight font-bold md:text-[88px] md:leading-[1.1] tracking-[-0.04em] text-primary uppercase mt-unit-sm">
              Contáctame
            </h1>
            <div className="h-px w-14 bg-primary/70 my-unit-lg" />
            <p className={`${PARRAFO} text-on-surface max-w-md`}>
              ¿Una sesión, un video para tu marca o contenido para redes?
              Cuéntame qué tienes en mente y te respondo con una propuesta.
            </p>
          </div>
        </section>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit-xl grid gap-unit-xl lg:grid-cols-[1.4fr_1fr]">
          {/* Formulario → WhatsApp */}
          <section aria-labelledby="titulo-formulario">
            <p className={ETIQUETA}>Escríbeme</p>
            <h2 id="titulo-formulario" className={`${TITULO} mt-unit-md mb-unit-lg`}>
              Cuéntame de tu proyecto
            </h2>
            <FormularioContacto />
          </section>

          {/* Canales directos */}
          <section aria-labelledby="titulo-canales" className="lg:border-l lg:border-outline-variant/60 lg:pl-unit-xl">
            <p className={ETIQUETA}>Directo</p>
            <h2 id="titulo-canales" className={`${TITULO} mt-unit-md mb-unit-lg`}>
              Otros canales
            </h2>
            <ul className="divide-y divide-outline-variant/40 border-y border-outline-variant/40">
              {CANALES.map((c) => (
                <li key={c.nombre}>
                  <a
                    href={c.href}
                    {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-unit-md py-5"
                  >
                    <span>
                      <span className="block text-label-mono uppercase tracking-[0.2em] text-outline">{c.nombre}</span>
                      <span className="block text-body-md text-primary mt-unit-xs break-all">{c.valor}</span>
                    </span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 shrink-0 text-on-surface-variant group-hover:translate-x-1 group-hover:text-primary transition duration-150">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className={`${PARRAFO} mt-unit-lg`}>
              Estamos en Pereira, Colombia.
            </p>
            <p className="text-caption text-outline mt-unit-md">
              Al escribirnos aceptas nuestra{" "}
              <Link href="/privacidad" className="underline hover:text-on-surface-variant">
                política de tratamiento de datos
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
