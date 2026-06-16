import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Code, Palette, Cpu } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const differentials = [
  {
    icon: Sparkles,
    title: "Especialistas em Imóveis",
    description:
      "Diferente de IAs genéricas, nossos agentes foram treinados com linguagem e processos do mercado imobiliário.",
  },
  {
    icon: Code,
    title: "Tecnologia Própria",
    description:
      "Stack moderna com integrações via API, garantindo flexibilidade e evolução contínua.",
  },
  {
    icon: Palette,
    title: "Personalização Total",
    description:
      "Cada agente assume a identidade da sua marca, com tom de voz e fluxos adaptados ao seu negócio.",
  },
  {
    icon: Cpu,
    title: "Dois Agentes, Uma Mente",
    description:
      "Danilo IA e Magnus IA se comunicam internamente, compartilhando dados para decisões integradas.",
  },
];

const Differentials = () => {
  return (
    <section id="differentials" className="section section-light">
      <div className="container">
        <SectionHeader
          tag="POR QUE NÓS"
          title="Diferenciais CORRETERIA IA"
          subtitle="O que torna nossos agentes únicos no mercado imobiliário."
        />

        <div className="differentials-grid">
          {differentials.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                className="differential-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="differential-icon">
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>
                <h3 className="differential-title">{item.title}</h3>
                <p className="differential-description">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
