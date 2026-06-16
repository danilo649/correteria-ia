import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink, defaultMessage } from "../utils/whatsapp";

const WhatsAppButton = ({
  message = defaultMessage,
  children = "Falar no WhatsApp",
  variant = "primary",
  className = "",
  ...props
}) => {
  return (
    <motion.a
      href={createWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-button whatsapp-button-${variant} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <MessageCircle size={20} fill="currentColor" />
      {children}
    </motion.a>
  );
};

export default WhatsAppButton;
