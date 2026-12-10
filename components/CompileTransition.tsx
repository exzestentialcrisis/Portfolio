"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Decorative only: the exhibition is present in the initial HTML.
export function CompileTransition({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <section id="software" aria-labelledby="gallery-heading" className="gallery-room">
      <div className="gallery-terminal" aria-hidden="true">
        <div className="gallery-terminal-label"><span>●</span> TERMINAL / PORTFOLIO</div>
        <motion.div
          initial={false}
          whileInView={reduceMotion ? undefined : { opacity: [1, 0.65, 1] }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65 }}
          className="gallery-command"
        >
          <span className="text-violet">$</span> npm run portfolio
          <motion.span
            className="gallery-build-status"
            initial={false}
            whileInView={reduceMotion ? undefined : { opacity: [0, 1], y: [5, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.35 }}
          >✓ Build complete / exhibition online</motion.span>
        </motion.div>
      </div>
      <div className="gallery-stage">
        <motion.div
          aria-hidden="true"
          className="gallery-light"
          initial={false}
          whileInView={reduceMotion ? undefined : { opacity: [0, 1, 0.65] }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: reduceMotion ? 0 : 0.15 }}
        />
        {children}
      </div>
    </section>
  );
}
