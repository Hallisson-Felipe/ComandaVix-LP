export const SITE_CONFIG = {
  name: "ComandaVix",
  tagline: "Sistema de Comandas Digitais",
  description: "Simplifique o atendimento com comandas digitais. Seus garçons registram pedidos pelo celular e a cozinha recebe tudo de forma organizada.",
  // WhatsApp configuration - Altere o número abaixo com DDD (ex: 5527999999999)
  whatsappNumber: "5527988011454",
  whatsappMessage: "Olá! Conheci o ComandaVix e gostaria de saber mais sobre o sistema.",
  instagramUrl: "https://instagram.com",
};

export const getWhatsAppUrl = (customMessage?: string) => {
  const message = encodeURIComponent(customMessage || SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
};
