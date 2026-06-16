import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink, defaultMessage } from "../utils/whatsapp";

const FinalCTA = () => {
  return (
    <section id="contact" className="final-cta">
      <div className="final-cta-bg">
        <div className="final-cta-glow final-cta-glow-1" />
        <div className="final-cta-glow final-cta-glow-2" />
      </div>
      <div className="container">
        <motion.div
          className="final-cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="final-cta-title">
            Pronto para <span className="text-gradient">transformar</span> sua
            operação?
          </h2>
          <p className="final-cta-description">
            Fale conosco no WhatsApp e descubra como o Danilo IA e o Magnus IA
            podem impulsionar seus resultados imobiliários.
          </p>
          <motion.a
            href={createWhatsAppLink(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg final-cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle size={24} />
            Falar no WhatsApp
          </motion.a>
          <p className="final-cta-note">
            Resposta em poucos minutos durante horário comercial
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
