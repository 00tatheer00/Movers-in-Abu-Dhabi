"use client";
import { motion, type Variants } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay, ease }}>
      {children}
    </motion.div>
  );
}

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
export const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};
