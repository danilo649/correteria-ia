import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { steps } from "../content/steps";

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section section-light how-it-works">
      <div className="container">
        <SectionHeader
          tag="PROCESSO SIMPLIFICADO"
          title="Como funciona"
          subtitle="Em 5 passos você tem seus agentes de IA operando sua imobiliária."
        />

        <div className="steps">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="step"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="step-line" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
