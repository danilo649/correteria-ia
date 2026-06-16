import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { testimonials } from "../content/testimonials";

const Testimonials = () => {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section id="testimonials" className="section section-light">
      <div className="container">
        <SectionHeader
          tag="DEPOIMENTOS"
          title="O que dizem sobre os agentes"
          subtitle="Em breve, depoimentos de clientes que transformaram suas operações com a CORRETERIA IA."
        />

        {hasTestimonials ? (
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="testimonial-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="testimonial-avatar"
                  />
                  <div>
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-role">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            className="testimonials-empty"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="testimonials-empty-icon">💬</div>
            <p className="testimonials-empty-text">
              Depoimentos em breve. Seja um dos primeiros a contar sua
              experiência com os agentes CORRETERIA IA.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
