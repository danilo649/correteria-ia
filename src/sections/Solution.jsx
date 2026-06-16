import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const solutions = [
  "Atendimento 24/7 sem filas de espera",
  "Follow-up automático e personalizado",
  "CRM integrado e dados centralizados",
  "Marketing com métricas reais de retorno",
  "Backoffice automatizado e eficiente",
  "Escalabilidade sem contratar mais pessoas",
];

const Solution = () => {
  return (
    <section id="solution" className="section section-dark solution-section">
      <div className="container">
        <div className="solution-grid">
          <motion.div
            className="solution-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="solution-tag">NOSSA SOLUÇÃO</span>
            <h2 className="solution-title">
              Dois agentes trabalhando
              <span className="text-gradient"> em conjunto</span> para sua
              operação
            </h2>
            <p className="solution-description">
              Enquanto o Danilo IA qualifica e atende seus leads, o Magnus IA
              organiza os dados, otimiza campanhas e gera insights para decisões
              mais inteligentes.
            </p>

            <ul className="solution-list">
              {solutions.map((item, index) => (
                <motion.li
                  key={index}
                  className="solution-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                >
                  <CheckCircle2 size={20} className="solution-check" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="solution-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="solution-dashboard">
              <div className="solution-dashboard-header">
                <span className="solution-dot solution-dot-1" />
                <span className="solution-dot solution-dot-2" />
                <span className="solution-dot solution-dot-3" />
                <span className="solution-dashboard-title">
                  Dashboard de Performance
                </span>
              </div>
              <div className="solution-dashboard-body">
                <div className="solution-stat-row">
                  <div className="solution-stat">
                    <div className="solution-stat-value">R$ 2.450.000</div>
                    <div className="solution-stat-label">Vendas no mês</div>
                  </div>
                  <div className="solution-badge">+30%</div>
                </div>

                <div className="solution-chart">
                  <div className="solution-chart-title">Leads por Canal</div>
                  <div className="solution-chart-bars">
                    {[
                      { label: "Meta Ads", value: 48, color: "#2f80ff" },
                      { label: "Google Ads", value: 28, color: "#19c2ff" },
                      { label: "Portais", value: 15, color: "#7b61ff" },
                      { label: "Indicação", value: 9, color: "#22c55e" },
                    ].map((bar) => (
                      <div key={bar.label} className="solution-chart-bar">
                        <div className="solution-chart-bar-track">
                          <motion.div
                            className="solution-chart-bar-fill"
                            style={{ backgroundColor: bar.color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${bar.value}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: 0.5,
                              ease: "easeOut",
                            }}
                          />
                        </div>
                        <span className="solution-chart-bar-label">
                          {bar.label}
                        </span>
                        <span className="solution-chart-bar-value">
                          {bar.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="solution-mini-stats">
                  <div className="solution-mini-stat">
                    <div className="solution-mini-stat-value">127</div>
                    <div className="solution-mini-stat-label">
                      Oportunidades
                    </div>
                    <div className="solution-mini-badge">+35%</div>
                  </div>
                  <div className="solution-mini-stat">
                    <div className="solution-mini-stat-value">94%</div>
                    <div className="solution-mini-stat-label">
                      Taxa de resposta
                    </div>
                    <div className="solution-mini-badge">+12%</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
