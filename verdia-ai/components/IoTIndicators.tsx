"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Droplets, Sun } from "lucide-react";

interface IoTData {
  moisture: number;
  waterReserve: number;
  lightLevel: string;
}

export default function IoTIndicators() {
  const [data, setData] = useState<IoTData>({
    moisture: 65,
    waterReserve: 680,
    lightLevel: "Optimal",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        moisture: Math.max(40, Math.min(85, prev.moisture + (Math.random() - 0.5) * 3)),
        waterReserve: Math.max(500, Math.min(750, prev.waterReserve + (Math.random() - 0.5) * 10)),
        lightLevel: Math.random() > 0.85 ? "Good" : "Optimal",
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const indicators = [
    {
      icon: <Droplets size={14} color="var(--color-primary)" />,
      label: "Air Moisture",
      value: `${Math.round(data.moisture)}%`,
      delay: 0,
    },
    {
      icon: <Droplets size={14} color="#4bb8e8" />,
      label: "H2O Reserve",
      value: `${Math.round(data.waterReserve)}ml`,
      delay: 0.1,
    },
    {
      icon: <Sun size={14} color="var(--color-accent)" />,
      label: "Light Level",
      value: data.lightLevel,
      delay: 0.2,
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        position: "relative",
      }}
    >
      {indicators.map((ind, i) => (
        <motion.div
          key={ind.label}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + ind.delay, duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          {/* Capsule */}
          <motion.div
            className="iot-capsule"
            whileHover={{
              scale: 1.04,
              boxShadow: "0 4px 20px rgba(47,111,94,0.18)",
            }}
            style={{ cursor: "default" }}
          >
            {ind.icon}
            <span style={{ color: "var(--color-text-secondary)", fontSize: "0.78rem" }}>
              <motion.span
                key={ind.value}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                style={{ fontWeight: "700", color: "var(--color-text-primary)" }}
              >
                {ind.value}
              </motion.span>{" "}
              {ind.label}
            </span>
          </motion.div>

          {/* Dot connector */}
          <motion.div
            className="pulse-dot"
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--color-primary)",
              flexShrink: 0,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
