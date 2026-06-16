import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { problems } from "../content/problems";

const Problems = () => {
  return (
    <section id="problems" className="section section-light">
      <div className="container">
        <SectionHeader
          tag="DESAFIOS DO MERCADO"
          title="Os problemas que resolvemos"
          subtitle="Imobiliárias e corretores perdem negócios todos os dias por problemas que a IA resolve de forma definitiva."
        />

        <div className="problems-grid">
          {problems.map((problem, index) => {
            const IconComponent = Icons[problem.icon] || Icons.AlertCircle;
            return (
              <motion.div
                key={problem.id}
                className="problem-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="problem-icon">
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>
                <h3 className="problem-title">{problem.title}</h3>
                <p className="problem-description">{problem.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Problems;
