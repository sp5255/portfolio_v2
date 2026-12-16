"use client";

import { motion } from "motion/react";
import Logo from "./Logo";
import { NAV } from "@/lib/data";

export default function Header() {
  return (
    <motion.header
      className="top"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Logo />
      <nav className="links">
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>
      <span className="availability">
        <motion.span
          style={{ display: "inline-block" }}
          animate={{ opacity: [1, 0.25, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ●
        </motion.span>{" "}
        Open to work
      </span>
    </motion.header>
  );
}
