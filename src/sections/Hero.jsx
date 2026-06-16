import React from "react";
import { motion } from "framer-motion";
import { Calendar, Users } from "lucide-react";
import { siteConfig } from "../content/siteConfig";
import { agents } from "../content/agents";
import { createWhatsAppLink } from "../utils/whatsapp";

const Hero = () => {
  const danilo = agents.find((a) => a.id === "danilo-ia");
  const magnus = agents.find((a) => a.id === "magnus-ia");

  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-tag">OPÇÃO ESTRATÉGICA PARA IMOBILIÁRIAS</span>
            <h1 className="hero-title">
              Dois agentes.
              <br />
              <span className="text-gradient">Uma operação</span>
              <br />
              <span className="text-gradient">mais inteligente.</span>
            </h1>
            <p className="hero-subtitle">
              Danilo IA cuida do relacionamento e atendimento.
              <br />
              Magnus IA cuida da inteligência, da gestão e da performance da sua operação imobiliária.
            </p>

            <div className="hero-buttons">
              <motion.a
                href={createWhatsAppLink(
                  "Olá, gostaria de agendar uma reunião para conhecer os agentes CORRETERIA IA."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar size={20} />
                Agendar Reunião
              </motion.a>
              <motion.a
                href="#agents"
                className="btn btn-outline btn-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Users size={20} />
                Conhecer Agentes
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            className="hero-cards"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="hero-chat-bubbles">
              <div className="chat-bubble chat-bubble-left">
                <div className="chat-header">Atendimento Inteligente</div>
                <div className="chat-text">
                  Olá! Posso te ajudar a encontrar o imóvel ideal?
                </div>
                <div className="chat-time">10:30 ✓✓</div>
              </div>
              <div className="chat-bubble chat-bubble-small">
                <div className="chat-header">Lead Qualificado</div>
                <div className="chat-text-small">
                  Interesse: Apartamento 2 quartos | Zona Sul
                  <br />
                  Orçamento: R$ 500k
                </div>
              </div>
              <div className="chat-bubble chat-bubble-agendamento">
                <div className="chat-header">✓ Agendamento</div>
                <div className="chat-text-small">
                  Visita agendada para amanhã às 15:00
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-agents"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="hero-agent hero-agent-danilo">
            <div className="hero-agent-vignette" />
            <img
              src={danilo?.image || "/images/agents/danilo-ia-hero.png"}
              alt={danilo?.name}
              className="hero-agent-img"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <div className="hero-agent-label">
              <div className="hero-agent-name">{danilo?.name}</div>
              <div className="hero-agent-tagline">{danilo?.tagline}</div>
            </div>
          </div>

          <div className="hero-agent hero-agent-magnus">
            <div className="hero-agent-vignette" />
            <img
              src={magnus?.image || "/images/agents/magnus-ia-hero.png"}
              alt={magnus?.name}
              className="hero-agent-img"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <div className="hero-agent-label">
              <div className="hero-agent-name">{magnus?.name}</div>
              <div className="hero-agent-tagline">{magnus?.tagline}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
