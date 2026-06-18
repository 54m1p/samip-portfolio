"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-24 bg-surface/40 border-y border-stone-900/60 px-6">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-amberAccent"
        >
          The Synergy
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-light tracking-wide"
        >
          Grounding in nature. Building in the browser.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-mutedText leading-relaxed font-light text-base md:text-lg max-w-2xl mx-auto"
        >
          I thrive where physical presence meets digital engineering. Leading treks across the high ranges 
          of Nepal, guiding serene weekend hikes around Kathmandu, and vibrating singing bowls requires absolute clarity. 
          I translate that same quiet focus into writing precise, clean, ultra-responsive code for your next project. 
          No fluff, no visual clutter—just intentional design built to last.
        </motion.p>
      </div>
    </section>
  );
}