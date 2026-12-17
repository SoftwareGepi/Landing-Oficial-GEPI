const WHATSAPP_GEPI = 'https://wa.me/5492657249135'

export function enlaceWhatsApp(mensaje: string) {
  return `${WHATSAPP_GEPI}?text=${encodeURIComponent(mensaje)}`
}
