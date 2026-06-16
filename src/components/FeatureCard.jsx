import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

const FeatureCard = ({ icon, label, variant = "light", index = 0 }) => {
  const IconComponent = Icons[icon] || Icons.Circle;

  return (
    <motion.div
      className={`feature-card feature-card-${variant}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      <div className="feature-icon">
        <IconComponent size={22} strokeWidth={1.5} />
      </div>
      <span className="feature-label">{label}</span>
    </motion.div>
  );
};

export default FeatureCard;
