import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { navigation } from "../content/navigation";
import { createWhatsAppLink, defaultMessage } from "../utils/whatsapp";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <a href="#hero" className="header-logo">
          CORRETERIA<span className="header-logo-accent"> IA</span>
        </a>

        <nav className="header-nav-desktop">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="header-link">
              {item.label}
            </a>
          ))}
          <a
            href={createWhatsAppLink(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            <MessageCircle size={16} />
            Falar no WhatsApp
          </a>
        </nav>

        <button
          className="header-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="header-nav-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="header-link-mobile"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={createWhatsAppLink(defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="header-cta-mobile"
            >
              <MessageCircle size={16} />
              Falar no WhatsApp
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
