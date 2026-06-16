import React from "react";
import { motion } from "framer-motion";

const SectionHeader = ({
  tag,
  title,
  subtitle,
  align = "center",
  light = false,
}) => {
  return (
    <motion.div
      className={`section-header section-header-${align}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      {tag && (
        <span className={`section-tag ${light ? "section-tag-light" : ""}`}>
          {tag}
        </span>
      )}
      {title && (
        <h2 className={`section-title ${light ? "text-white" : ""}`}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          className={`section-subtitle ${light ? "section-subtitle-light" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
