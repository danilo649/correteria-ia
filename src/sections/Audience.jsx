import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { audience } from "../content/audience";

const Audience = () => {
  return (
    <section id="audience" className="section section-dark">
      <div className="container">
        <SectionHeader
          tag="PARA QUEM É"
          title="Quem pode usar os agentes"
          subtitle="Desde corretores autônomos até incorporadoras, a CORRETERIA IA se adapta ao seu tamanho e necessidade."
          light
        />

        <div className="audience-grid">
          {audience.map((item, index) => {
            const IconComponent = Icons[item.icon] || Icons.Circle;
            return (
              <motion.div
                key={item.id}
                className="audience-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="audience-icon">
                  <IconComponent size={32} strokeWidth={1.5} />
                </div>
                <h3 className="audience-title">{item.title}</h3>
                <p className="audience-description">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Audience;
