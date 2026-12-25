import React from "react";
import { motion } from "framer-motion";
import styles from "./HabitButton.module.scss";

interface HabitButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
}

const HabitButton: React.FC<HabitButtonProps> = ({
  text,
  onClick,
  className,
}) => {
  return (
    <motion.button
      className={`${styles.button} ${className || ""}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {text}
    </motion.button>
  );
};

export default HabitButton;
