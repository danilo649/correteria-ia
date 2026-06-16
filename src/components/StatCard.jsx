import React from "react";
import { motion } from "framer-motion";

const StatCard = ({ value, label, description, index = 0 }) => {
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {description && <p className="stat-description">{description}</p>}
    </motion.div>
  );
};

export default StatCard;
