"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="cta"
      style={{ padding: "6rem 2rem", background: "var(--color-background)" }}
      ref={ref}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          style={{
            background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 60%, #4caf8c 100%)",
            borderRadius: "2rem",
            padding: "5rem 3rem",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative background circles */}
          <div
            style={{
              position: "absolute",
              top: "-60px",
              right: "-60px",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-80px",
              left: "-40px",
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.04)",
              pointerEvents: "none",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.25)",
              color: "white",
              padding: "6px 16px",
              borderRadius: "999px",
              fontSize: "0.78rem",
              fontWeight: "600",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            <Sparkles size={12} />
            Limited Early Access
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
              fontWeight: "700",
              color: "white",
              letterSpacing: "-0.02em",
              marginBottom: "1.25rem",
              lineHeight: 1.15,
            }}
          >
            Start caring smarter,
            <br />
            <em>not harder.</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.8)",
              maxWidth: "500px",
              margin: "0 auto 2.5rem",
              lineHeight: 1.7,
            }}
          >
            Join thousands of plant enthusiasts already using Verdia AI to grow
            healthier, greener lives.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "white",
                color: "var(--color-primary)",
                padding: "16px 36px",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "1rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Try Verdia Now
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="#story"
              whileHover={{ scale: 1.03 }}
              style={{
                background: "transparent",
                color: "white",
                padding: "16px 32px",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "1rem",
                border: "2px solid rgba(255,255,255,0.4)",
              }}
            >
              Learn More
            </motion.a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            style={{
              marginTop: "3rem",
              display: "flex",
              justifyContent: "center",
              gap: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "Plants Monitored", value: "12,400+" },
              { label: "Happy Growers", value: "3,200+" },
              { label: "Avg Health Score", value: "94%" },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.6rem",
                    fontWeight: "700",
                    color: "white",
                    lineHeight: 1,
                    marginBottom: "4px",
                  }}
                >
                  {stat.value}
                </p>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.7)" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
