"use client";

import { motion } from "framer-motion";
import { Leaf, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="support"
      style={{
        background: "var(--color-text-primary)",
        color: "white",
        padding: "4rem 2rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
            gap: "2rem",
            marginBottom: "3rem",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  background: "var(--color-primary)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Leaf size={18} color="white" />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.2rem",
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                }}
              >
                VERDIA
              </span>
            </div>
            <p
              style={{
                fontSize: "0.86rem",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.7,
                maxWidth: "240px",
                marginBottom: "1.5rem",
              }}
            >
              The intelligent plant care platform that connects your plants to the
              power of AI and IoT.
            </p>
            {/* Social links */}
            <div style={{ display: "flex", gap: "12px" }}>
              {[
                { icon: <MessageCircle size={16} />, label: "Twitter" },

                { icon: <Mail size={16} />, label: "Email" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  whileHover={{ scale: 1.15, color: "var(--color-mint)" }}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                  }}
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {[
            {
              title: "Product",
              links: ["Smart Pot", "Sensor Kit", "AI Camera", "Pricing"],
            },
            {
              title: "Company",
              links: ["Our Story", "Blog", "Careers", "Press"],
            },
            {
              title: "Support",
              links: ["Help Center", "Community", "API Docs", "Contact"],
            },
          ].map((col) => (
            <div key={col.title}>
              <p
                style={{
                  fontSize: "0.8rem",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "1rem",
                }}
              >
                {col.title}
              </p>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                {col.links.map((link) => (
                  <motion.a
                    key={link}
                    href="#"
                    whileHover={{ x: 4, color: "var(--color-mint)" }}
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      fontSize: "0.88rem",
                      transition: "color 0.2s",
                    }}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
            © 2026 Verdia AI. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.4)",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
