import React from "react";
import { MessageCircle, Mail } from "lucide-react";
import { siteConfig } from "../content/siteConfig";
import { createWhatsAppLink, defaultMessage } from "../utils/whatsapp";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              CORRETERIA<span className="footer-logo-accent"> IA</span>
            </div>
            <p className="footer-tagline">{siteConfig.slogan}</p>
            <div className="footer-contact">
              <a
                href={createWhatsAppLink(defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item"
              >
                <MessageCircle size={16} />
                {siteConfig.whatsappDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="footer-contact-item"
              >
                <Mail size={16} />
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-links-title">Navegação</h4>
            <a href="#hero" className="footer-link">Início</a>
            <a href="#agents" className="footer-link">Agentes</a>
            <a href="#solution" className="footer-link">Solução</a>
            <a href="#how-it-works" className="footer-link">Como Funciona</a>
            <a href="#differentials" className="footer-link">Diferenciais</a>
          </div>

          <div className="footer-links">
            <h4 className="footer-links-title">Agentes</h4>
            <a href="#danilo-ia" className="footer-link">Danilo IA</a>
            <a href="#magnus-ia" className="footer-link">Magnus IA</a>
            <a href="#custom-projects" className="footer-link">Projetos Personalizados</a>
          </div>

          <div className="footer-links">
            <h4 className="footer-links-title">Legal</h4>
            <a href={siteConfig.privacyPolicyUrl} className="footer-link">Política de Privacidade</a>
            <a href={siteConfig.termsUrl} className="footer-link">Termos de Uso</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {siteConfig.legalName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
