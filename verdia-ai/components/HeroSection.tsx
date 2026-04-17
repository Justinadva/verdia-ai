"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import IoTIndicators from "./IoTIndicators";
import TemperatureBar from "./TemperatureBar";
import { ArrowRight, Play, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "var(--color-background)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "90px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background blobs */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(230,244,241,0.8) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-8%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(244,162,97,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 2rem",
          width: "100%",
        }}
      >
        {/* TOP: Full-width headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "3rem", position: "relative" }}
        >
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.8rem, 6vw, 6.5rem)",
              fontWeight: "700",
              color: "var(--color-text-primary)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.3em",
            }}
          >
            <span>Elevate</span>
            <motion.span
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ delay: 1.5, duration: 1.2, repeat: Infinity, repeatDelay: 6 }}
              style={{ fontSize: "0.75em", display: "inline-block" }}
            >
              🌸
            </motion.span>
            <span>your green sanctuary.</span>
          </h1>
        </motion.div>

        {/* MIDDLE: 3-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr 1fr",
            gap: "2rem",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left Column: IoT Indicators */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <IoTIndicators />
          </motion.div>

          {/* Center Column: Plant Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            {/* Curved SVG lines connecting indicators to pot */}
            <svg
              style={{
                position: "absolute",
                left: "-120px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "130px",
                height: "220px",
                overflow: "visible",
                pointerEvents: "none",
              }}
              viewBox="0 0 130 220"
            >
              <path
                d="M 0 20 Q 100 20 130 110"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 0 110 Q 80 110 130 110"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 0 200 Q 100 200 130 110"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Floating plant image */}
            <div
              className="float-anim"
              style={{
                position: "relative",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "320px",
                  height: "420px",
                }}
              >
                {/* Glow behind pot */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "10%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "220px",
                    height: "60px",
                    background: "radial-gradient(ellipse, rgba(47,111,94,0.15) 0%, transparent 70%)",
                    filter: "blur(12px)",
                    borderRadius: "50%",
                  }}
                />
                <Image
                  src="/smart-pot.png"
                  alt="Verdia smart plant pot with IoT sensor"
                  fill
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: CTA + Insight */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.8rem",
            }}
          >
            {/* Subtext */}
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.7,
                color: "var(--color-text-secondary)",
                maxWidth: "280px",
              }}
            >
              Achieve perfect plant wellness. Our intelligent monitor provides
              tailored care insights to help your greens flourish, starting today.
            </p>

            {/* CTA Button */}
            <motion.a
              href="#products"
              whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(47,111,94,0.3)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "var(--color-primary)",
                color: "white",
                padding: "14px 28px",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "0.95rem",
                width: "fit-content",
                transition: "all 0.2s",
              }}
            >
              Get Verdia
              <ArrowRight size={16} />
            </motion.a>

            {/* Insight Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{
                background: "var(--color-card)",
                borderRadius: "1.25rem",
                overflow: "hidden",
                boxShadow: "var(--shadow-soft)",
                border: "1px solid var(--color-border)",
              }}
            >
              {/* Circular plant image */}
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "1.6",
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "1.25rem 1.25rem 0 0",
                  }}
                >
                  <Image
                    src="/plant-insight.png"
                    alt="Plant insights visualization"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  {/* Dark overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.15)",
                    }}
                  />
                  {/* Play button */}
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.95)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                    }}
                  >
                    <Play size={16} fill="var(--color-primary)" color="var(--color-primary)" />
                  </div>
                </div>
              </div>

              <div style={{ padding: "14px 16px" }}>
                <div
                  style={{
                    width: "24px",
                    height: "2px",
                    background: "var(--color-primary)",
                    marginBottom: "8px",
                    borderRadius: "999px",
                  }}
                />
                <p
                  style={{
                    fontWeight: "700",
                    fontSize: "0.9rem",
                    color: "var(--color-text-primary)",
                    marginBottom: "4px",
                  }}
                >
                  Tailored plant insights
                </p>
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.5,
                  }}
                >
                  AI delivers watering & lighting recommendations via smartphone, automated from real sensor data.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Temperature Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ marginTop: "3rem" }}
        >
          <TemperatureBar />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: "absolute",
            left: "2rem",
            bottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              color: "var(--color-text-secondary)",
              writingMode: "vertical-rl",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={14} color="var(--color-text-secondary)" />
          </motion.div>
        </motion.div>
      </div>

      <style jsx global>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > :nth-child(2) {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
