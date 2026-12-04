import tienda from '../data/tienda.json';

export function whatsapp(mensaje = tienda.mensajeWhatsapp) {
  return `https://wa.me/${tienda.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
export function whatsappProducto(titulo: string) {
  return whatsapp(`¡Hola! Quiero consultar por "${titulo}" que vi en la página.`);
}
export const instagram = `https://instagram.com/${tienda.instagram}`;
