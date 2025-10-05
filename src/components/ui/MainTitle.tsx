"use client";

import React from "react";
import { motion } from "framer-motion";

interface MainTitleProps {
  children: React.ReactNode;
}

export default function MainTitle({ children }: MainTitleProps) {
  return (
    <motion.h1
      className="text-black text-4xl font-bold text-center"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.h1>
  );
}
