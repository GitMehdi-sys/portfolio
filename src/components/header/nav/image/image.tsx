import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./style.module.scss";

interface IndexProps {
  src: string;
  title: string;
  index: number;
  count: number;
  isActive: boolean;
}

const descriptions: Record<string, string> = {
  Home: "Interactive 3D portfolio",
  About: "Principles, experience, and approach",
  Skills: "Tools and technologies",
  Projects: "Selected work and experiments",
  Contact: "Start a conversation",
};

const Index: React.FC<IndexProps> = ({ src, title, index, count, isActive }) => {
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
        <span className={styles.previewLabel}><span className={styles.liveDot} /> Section preview</span>
        <span className={styles.previewCount}>{String(index + 1).padStart(2, "0")} <span>/</span> {String(count).padStart(2, "0")}</span>
      </div>
      <div className={styles.previewFrame}>
        <Image src={src} fill sizes="(min-width: 1000px) 42vw, 80vw" className={styles.previewImage} alt={`${title} section preview`} />
      </div>
      <div className={styles.previewCaption}>
        <div className={styles.captionCopy}>
          <h3>{title}</h3>
          <p>{descriptions[title] ?? "Explore the portfolio"}</p>
        </div>
        <span className={styles.previewAction} aria-hidden="true"><ArrowUpRight /></span>
      </div>
    </motion.div>
  );
};

export default Index;
