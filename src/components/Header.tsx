import React from "react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <motion.h1 initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
        Habit Tracker
      </motion.h1>
    </motion.header>
  );
};

export default Header;
