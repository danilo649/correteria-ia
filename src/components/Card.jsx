import React from "react";
import { motion } from "framer-motion";

const Card = ({ children, variant = "light", className = "", icon: Icon, title, ...props }) => {
  const variants = {
    light: "card-light",
    dark: "card-dark",
    agent: "card-agent",
    stat: "card-stat",
    feature: "card-feature",
  };

  const classNames = `card ${variants[variant] || variants.light} ${className}`;

  return (
    <motion.div
      className={classNames}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      {...props}
    >
      {Icon && (
        <div className="card-icon">
          <Icon size={28} />
        </div>
      )}
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </motion.div>
  );
};

export default Card;
