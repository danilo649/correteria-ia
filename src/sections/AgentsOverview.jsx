import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { agents } from "../content/agents";
import FeatureCard from "../components/FeatureCard";
import { createWhatsAppLink } from "../utils/whatsapp";

const AgentsOverview = () => {
  return (
    <section id="agents" className="section section-light">
      <div className="container">
        <div className="agents-divider">
          <div className="agents-divider-line" />
          <span className="agents-divider-text">CONHEÇA CADA AGENTE</span>
          <div className="agents-divider-line" />
        </div>

        <div className="agents-grid">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              className={`agent-card agent-card-${agent.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="agent-card-header">
                <div className="agent-card-image-wrapper">
                  <img
                    src={`/images/agents/${agent.id}-card.png`}
                    alt={agent.name}
                    className="agent-card-image"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="agent-card-image-placeholder">
                    {agent.name}
                  </div>
                </div>
                <div className="agent-card-meta">
                  <h3 className="agent-card-name">{agent.name}</h3>
                  <p className="agent-card-role">{agent.role}</p>
                  <p className="agent-card-description">{agent.description}</p>
                </div>
              </div>

              <div className="agent-card-features">
                {agent.features.map((feature, fIndex) => (
                  <FeatureCard
                    key={fIndex}
                    icon={feature.icon}
                    label={feature.label}
                    variant={agent.id === "magnus-ia" ? "dark" : "light"}
                    index={fIndex}
                  />
                ))}
              </div>

              <motion.a
                href={createWhatsAppLink(agent.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="agent-card-cta"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {agent.cta}
                <ArrowDown size={16} style={{ transform: "rotate(-90deg)" }} />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentsOverview;
