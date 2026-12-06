"use client";

import { SERVICIOS, WHATSAPP_URL } from "@/lib/site";

// ponytail: el sitio es estático (sin servidor ni base de datos), así que el
// formulario no envía nada: arma el mensaje y lo abre en WhatsApp, que es por
// donde Reflexcam ya atiende. Si algún día hace falta guardar solicitudes, va
// un endpoint propio y un aviso de tratamiento de datos en el formulario.
const CAMPO =
  "w-full border border-outline-variant/60 bg-surface-container-lowest px-unit-md py-3 text-body-md text-primary placeholder:text-outline focus:border-primary/70 focus:outline-none transition-colors duration-150";
const ETIQUETA_CAMPO = "block text-label-mono uppercase tracking-[0.2em] text-on-surface-variant mb-unit-sm";

export function armarMensaje(datos: { nombre: string; servicio: string; fecha: string; mensaje: string }) {
  const lineas = [`Hola Reflexcam, soy ${datos.nombre.trim()}.`];
  if (datos.servicio) lineas.push(`Me interesa: ${datos.servicio}.`);
  if (datos.fecha) lineas.push(`Fecha tentativa: ${datos.fecha}.`);
  if (datos.mensaje.trim()) lineas.push("", datos.mensaje.trim());
  return lineas.join("\n");
}

export default function FormularioContacto() {
  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const texto = armarMensaje({
      nombre: String(f.get("nombre") ?? ""),
      servicio: String(f.get("servicio") ?? ""),
      fecha: String(f.get("fecha") ?? ""),
      mensaje: String(f.get("mensaje") ?? ""),
    });
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={enviar} className="grid gap-unit-lg sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="nombre" className={ETIQUETA_CAMPO}>
          Tu nombre
        </label>
        <input id="nombre" name="nombre" required autoComplete="name" maxLength={80} className={CAMPO} placeholder="¿Cómo te llamas?" />
      </div>
      <div>
        <label htmlFor="servicio" className={ETIQUETA_CAMPO}>
          Servicio
        </label>
        <select id="servicio" name="servicio" defaultValue="" className={`${CAMPO} [color-scheme:dark]`}>
          <option value="">Aún no lo sé</option>
          {SERVICIOS.map((s) => (
            <option key={s.nombre} value={s.nombre}>
              {s.nombre}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="fecha" className={ETIQUETA_CAMPO}>
          Fecha tentativa <span className="normal-case tracking-normal text-outline">(opcional)</span>
        </label>
        <input id="fecha" name="fecha" maxLength={40} className={CAMPO} placeholder="Ej.: mediados de enero" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="mensaje" className={ETIQUETA_CAMPO}>
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          maxLength={1000}
          className={`${CAMPO} resize-y`}
          placeholder="Qué quieres lograr, para qué marca o evento, dónde…"
        />
      </div>
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-unit-md">
        <button
          type="submit"
          className="group inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-unit-md bg-primary text-background px-unit-lg py-unit-md text-label-mono uppercase tracking-[0.2em] hover:bg-on-surface-variant transition-colors duration-150 cursor-pointer"
        >
          Enviar por WhatsApp
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 group-hover:translate-x-1 transition-transform duration-150">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
        <p className="text-caption text-outline">
          Se abre tu WhatsApp con el mensaje listo; aquí no se guarda nada.
        </p>
      </div>
    </form>
  );
}
