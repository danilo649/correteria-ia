import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { ecosystem } from "../content/ecosystem";

const Ecosystem = () => {
  return (
    <section id="ecosystem" className="section section-light">
      <div className="container">
        <SectionHeader
          tag="ECOSSISTEMA INTEGRADO"
          title="Conectado com suas ferramentas"
          subtitle="Os agentes se integram com as principais plataformas do mercado imobiliário."
        />

        <div className="ecosystem-grid">
          {ecosystem.map((item, index) => {
            const IconComponent = Icons[item.icon] || Icons.Circle;
            return (
              <motion.div
                key={item.id}
                className="ecosystem-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="ecosystem-icon">
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>
                <h3 className="ecosystem-name">{item.name}</h3>
                <p className="ecosystem-description">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
