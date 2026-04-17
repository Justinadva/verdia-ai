"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";
import { Activity, Brain, Smartphone } from "lucide-react";

const features = [
  {
    icon: <Activity size={28} color="var(--color-primary)" />,
    title: "Real-time Monitoring",
    description:
      "Multi-sensor arrays continuously read soil moisture, ambient temperature, and light intensity — all streamed live to your dashboard.",
    badge: "IoT Sensors",
    badgeColor: "var(--color-mint)",
    badgeTextColor: "var(--color-primary)",
  },
  {
    icon: <Brain size={28} color="var(--color-accent)" />,
    title: "AI Plant Health Detection",
    description:
      "The integrated AI camera module scans leaf patterns and color variations to detect disease, nutrient deficiency, or pest threats early.",
    badge: "AI Vision",
    badgeColor: "rgba(244,162,97,0.15)",
    badgeTextColor: "var(--color-accent-dark)",
  },
  {
    icon: <Smartphone size={28} color="#4bb8e8" />,
    title: "Mobile Dashboard",
    description:
      "Monitor your entire plant ecosystem from anywhere via our responsive web app and native mobile experience — beautifully designed, always in sync.",
    badge: "Cross-Platform",
    badgeColor: "rgba(75,184,232,0.12)",
    badgeTextColor: "#2196a8",
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="story"
      style={{
        padding: "6rem 2rem",
        background: "var(--color-background)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <span
            style={{
              display: "inline-block",
              background: "var(--color-mint)",
              color: "var(--color-primary)",
              padding: "6px 16px",
              borderRadius: "999px",
              fontSize: "0.78rem",
              fontWeight: "600",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Built for Plant Lovers
          </span>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: "700",
              color: "var(--color-text-primary)",
              letterSpacing: "-0.02em",
              marginBottom: "1rem",
            }}
          >
            Everything your plants need,
            <br />
            <em>intelligently delivered.</em>
          </h2>
          <p
            style={{
              color: "var(--color-text-secondary)",
              fontSize: "1rem",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            From real-time sensor data to AI-powered diagnostics, Verdia brings
            precision care to every leaf.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
          className="features-grid"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={cardVariants as any}
              whileHover={{ y: -6, boxShadow: "var(--shadow-md)" }}
              style={{
                background: "var(--color-card)",
                borderRadius: "1.25rem",
                padding: "2rem",
                border: "1px solid var(--color-border)",
                boxShadow: "var(--shadow-soft)",
                cursor: "default",
                transition: "box-shadow 0.2s",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "1rem",
                  background: "var(--color-background)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}
              >
                {f.icon}
              </div>
              <span
                style={{
                  display: "inline-block",
                  background: f.badgeColor,
                  color: f.badgeTextColor,
                  padding: "3px 10px",
                  borderRadius: "999px",
                  fontSize: "0.72rem",
                  fontWeight: "600",
                  marginBottom: "0.75rem",
                }}
              >
                {f.badge}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  color: "var(--color-text-primary)",
                  marginBottom: "0.75rem",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx global>{`
        @media (max-width: 900px) {
          .features-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
