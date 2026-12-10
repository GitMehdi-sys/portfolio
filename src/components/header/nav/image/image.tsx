import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import styles from "./style.module.scss";

interface IndexProps {
  src: string;
  title: string;
  isActive: boolean;
}

const Index: React.FC<IndexProps> = ({ src, title, isActive }) => {
  const previewOpacity = {
    initial: { opacity: 0 },
    open: { opacity: 1, transition: { duration: 0.35 } },
    closed: { opacity: 0.86, transition: { duration: 0.35 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
  };
  return (
    <motion.div
      variants={previewOpacity}
      initial="initial"
      animate={isActive ? "open" : "closed"}
      className={styles.imageContainer}
    >
      <div className={styles.previewHeading}>
        <span>Page preview</span>
        <span>GitMehdi-sys · Portfolio</span>
      </div>
      <div className={styles.previewFrame}>
        <Image src={src} fill sizes="(min-width: 1000px) 42vw, 80vw" className={styles.previewImage} alt={`${title} section preview`} />
      </div>
      <div className={styles.previewCaption}>
        <span>{title}</span>
        <span className={styles.liveDot} />
      </div>
    </motion.div>
  );
};

export default Index;
