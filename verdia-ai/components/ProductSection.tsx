"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";

const products = [
  {
    id: "smart-pot",
    name: "Smart Pot",
    tagline: "The heart of Verdia",
    description:
      "Geometric, IoT-embedded pot with built-in soil sensor, water level indicator, and ambient light reader.",
    price: "$149",
    image: "/product-pot.png",
    badge: "Bestseller",
    badgeColor: "var(--color-primary)",
    features: ["Soil Moisture Sensor", "Water Level Alert", "Light Sensor", "Wi-Fi Connected"],
  },
  {
    id: "sensor-kit",
    name: "Sensor Kit",
    tagline: "Upgrade any plant",
    description:
      "Retrofit any existing pot with 3 precision probes for moisture, pH, and temperature — no replanting needed.",
    price: "$79",
    image: "/product-sensor.png",
    badge: "Popular",
    badgeColor: "#4bb8e8",
    features: ["3 Probe Sensors", "Bluetooth 5.0", "1-year battery", "App Ready"],
  },
  {
    id: "ai-camera",
    name: "AI Camera Module",
    tagline: "Vision for plant health",
    description:
      "Clip-on micro camera with edge AI. Detects disease, monitors growth, and sends photo reports weekly.",
    price: "$109",
    image: "/product-camera.png",
    badge: "New",
    badgeColor: "var(--color-accent)",
    features: ["2MP AI Camera", "Disease Detection", "Weekly Reports", "Night Vision"],
  },
];

export default function ProductSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="products"
      style={{ padding: "6rem 2rem", background: "var(--color-background)" }}
      ref={ref}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "3rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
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
                marginBottom: "0.75rem",
              }}
            >
              Our Collection
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: "700",
                color: "var(--color-text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              Built for every green home.
            </h2>
          </div>
          <a
            href="#support"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--color-primary)",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "0.9rem",
            }}
          >
            View all products
            <ArrowRight size={16} />
          </a>
        </motion.div>

        {/* Product Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
          className="products-grid"
        >
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8 }}
              style={{
                background: "var(--color-card)",
                borderRadius: "1.5rem",
                overflow: "hidden",
                border: "1px solid var(--color-border)",
                boxShadow: "var(--shadow-soft)",
                transition: "box-shadow 0.2s",
                cursor: "pointer",
              }}
            >
              {/* Image area */}
              <div
                style={{
                  position: "relative",
                  background: "var(--color-background)",
                  aspectRatio: "1.2",
                  overflow: "hidden",
                }}
              >
                {/* Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "14px",
                    zIndex: 2,
                    background: product.badgeColor,
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "999px",
                    fontSize: "0.72rem",
                    fontWeight: "700",
                  }}
                >
                  {product.badge}
                </div>

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: "1.5rem" }}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-text-secondary)",
                    marginBottom: "4px",
                  }}
                >
                  {product.tagline}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.3rem",
                    fontWeight: "700",
                    color: "var(--color-text-primary)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {product.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.84rem",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: "1rem",
                  }}
                >
                  {product.description}
                </p>

                {/* Feature tags */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginBottom: "1.25rem",
                  }}
                >
                  {product.features.map((feat) => (
                    <span
                      key={feat}
                      style={{
                        background: "var(--color-background)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "999px",
                        padding: "3px 10px",
                        fontSize: "0.7rem",
                        color: "var(--color-text-secondary)",
                        fontWeight: "500",
                      }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.5rem",
                      fontWeight: "700",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {product.price}
                  </span>
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      background: "var(--color-primary-dark)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: "var(--color-primary)",
                      color: "white",
                      border: "none",
                      padding: "10px 20px",
                      borderRadius: "999px",
                      fontWeight: "600",
                      fontSize: "0.84rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Star size={13} fill="white" />
                    Add to Cart
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 900px) {
          .products-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
