"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Thermometer } from "lucide-react";

export default function TemperatureBar() {
  const [temp, setTemp] = useState(24);

  useEffect(() => {
    const interval = setInterval(() => {
      setTemp((prev) =>
        Math.max(18, Math.min(30, prev + (Math.random() - 0.5) * 0.8))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Normalize temp to 0-100%
  const percentage = ((temp - 18) / (30 - 18)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        maxWidth: "520px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          minWidth: "100px",
        }}
      >
        <Thermometer size={16} color="var(--color-primary)" />
        <motion.span
          key={Math.round(temp)}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontSize: "0.85rem",
            fontWeight: "700",
            color: "var(--color-text-primary)",
          }}
        >
          {temp.toFixed(1)}°C
        </motion.span>
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--color-text-secondary)",
          }}
        >
          Ideal Temp.
        </span>
      </div>

      {/* Track */}
      <div
        style={{
          flex: 1,
          height: "10px",
          borderRadius: "999px",
          background: "#e5e7eb",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Gradient fill */}
        <div
          className="temp-gradient"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "999px",
          }}
        />
        {/* Thumb indicator */}
        <motion.div
          animate={{ left: `calc(${percentage}% - 7px)` }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          style={{
            position: "absolute",
            top: "50%",
            width: "14px",
            height: "14px",
            marginTop: "-7px",
            borderRadius: "50%",
            background: "white",
            border: "2px solid var(--color-primary)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
          }}
        />
      </div>
    </motion.div>
  );
}
