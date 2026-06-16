import { siteConfig } from "../content/siteConfig";

export function createWhatsAppLink(message) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodedMessage}`;
}

export const defaultMessage =
  "Olá, tenho interesse em conhecer os agentes da IA da CORRETERIA IA para minha operação imobiliária.";
