import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, ArrowRight } from "lucide-react";
import { createWhatsAppLink } from "../utils/whatsapp";

const CustomProjects = () => {
  return (
    <section id="custom-projects" className="section section-dark">
      <div className="container">
        <motion.div
          className="custom-projects"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="custom-projects-content">
            <div className="custom-projects-icon">
              <Lightbulb size={40} />
            </div>
            <h2 className="custom-projects-title">
              Tem um projeto específico em mente?
            </h2>
            <p className="custom-projects-description">
              Além dos agentes prontos, desenvolvemos soluções sob medida para
              desafios únicos da sua operação imobiliária. Automações
              personalizadas, integrações específicas, fluxos customizados e
              muito mais.
            </p>
            <motion.a
              href={createWhatsAppLink(
                "Olá, tenho um projeto específico e gostaria de conversar sobre uma solução personalizada."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tech btn-lg"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Falar sobre projeto personalizado
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CustomProjects;
