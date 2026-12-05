import tienda from '../data/tienda.json';

export function whatsapp(mensaje = tienda.mensajeWhatsapp) {
  return `https://wa.me/${tienda.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
export function whatsappProducto(titulo: string) {
  return whatsapp(`¡Hola! Quiero consultar por "${titulo}" que vi en la página.`);
}
export const instagram = `https://instagram.com/${tienda.instagram}`;
export function whatsappSet(titulo: string, opcion: string) {
  return whatsapp(
    `¡Hola! Me gustaría hacer un pedido de *${titulo}* (${opcion}).\n\n` +
      'Te dejo los detalles:\n- Nombre y apellido: \n- Envío o retiro: \n- Medio de pago: \n- Modelos elegidos: ',
  );
}
/** Nombre corto para la dirección de un set: "2026-12-02-set-navidad" → "set-navidad". */
export function slug(id: string) {
  return id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}
