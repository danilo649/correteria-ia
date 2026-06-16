import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { agents } from "../content/agents";
import FeatureCard from "../components/FeatureCard";
import { createWhatsAppLink } from "../utils/whatsapp";

const MagnusIA = () => {
  const agent = agents.find((a) => a.id === "magnus-ia");

  return (
    <section className="section agent-section agent-section-dark" id="magnus-ia">
      <div className="container">
        <div className="agent-detail agent-detail-reverse">
          <motion.div
            className="agent-detail-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="agent-detail-title text-gradient">{agent?.name}</h2>
            <p className="agent-detail-subtitle agent-detail-subtitle-light">
              {agent?.description}
            </p>

            <div className="agent-detail-features">
              {agent?.features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  label={feature.label}
                  variant="dark"
                  index={index}
                />
              ))}
            </div>

            <motion.a
              href={createWhatsAppLink(agent?.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tech btn-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {agent?.cta}
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>

          <motion.div
            className="agent-detail-visual"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="agent-detail-image-wrapper">
              <img
                src={agent?.image || "/images/agents/magnus-ia-hero.png"}
                alt={agent?.name}
                className="agent-detail-image"
                onError={(e) => (e.target.style.display = "none")}
              />
              <div className="agent-detail-glow agent-detail-glow-purple" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MagnusIA;
