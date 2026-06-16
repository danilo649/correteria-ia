import React from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { stats } from "../content/stats";
import { createWhatsAppLink } from "../utils/whatsapp";

const Performance = () => {
  return (
    <section className="performance-strip">
      <div className="container">
        <div className="performance-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="performance-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="performance-icon">
                {index === 0 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>
                )}
                {index === 1 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                )}
                {index === 2 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                )}
                {index === 3 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                )}
              </div>
              <div className="performance-text">
                <div className="performance-label">{stat.label}</div>
                <div className="performance-description">{stat.description}</div>
              </div>
            </motion.div>
          ))}

          <motion.a
            href={createWhatsAppLink("Olá, gostaria de agendar uma reunião para conhecer os agentes CORRETERIA IA.")}
            target="_blank"
            rel="noopener noreferrer"
            className="performance-cta"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Calendar size={24} />
            <div>
              <div className="performance-cta-title">AGENDAR REUNIÃO</div>
              <div className="performance-cta-subtitle">Atendimento inicial via WhatsApp</div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Performance;
