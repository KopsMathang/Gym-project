export const GYM_NAME = "Nelson's Gym";
export const OWNER_NAME = "Prudence";
export const WHATSAPP_NUMBER = "+27722392514";
export const CONTACT_EMAIL = "kopanomathang@gmail.com";
export const ADDRESS = "261 De Boulevard Overton Apartments, Silverton, Pretoria";

export function makeWhatsAppUrl(number: string, text: string): string {
  const clean = number.replace(/[^0-9]/g, "");
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${clean}?text=${encoded}`;
}
