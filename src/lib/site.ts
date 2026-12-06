export const WHATSAPP_URL = "https://wa.me/573216621901";

// Dominio propio desde 2026-09-16; NEXT_PUBLIC_SITE_URL solo para previews.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://reflexcamph.com";

export const CORREO = "reflexcamphotography@gmail.com";
export const INSTAGRAM_URL = "https://instagram.com/Reflexcam01_";
export const TIKTOK_URL = "https://tiktok.com/@reflexcam01";

// Los usan «Sobre mí» (tarjetas con icono) y «Contacto» (lista del formulario).
export const SERVICIOS = [
  { nombre: "Fotografía Profesional", icono: "camara" },
  { nombre: "Producción Audiovisual", icono: "claqueta" },
  { nombre: "Diseño Gráfico y Branding", icono: "pincel" },
  { nombre: "Contenido para Redes Sociales", icono: "play" },
  { nombre: "Fotografía de Producto y Publicidad", icono: "caja" },
  { nombre: "Soluciones Creativas", icono: "bombillo" },
] as const;
