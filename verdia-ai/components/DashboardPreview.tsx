"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Droplets, Zap, Sun, TrendingUp } from "lucide-react";

function generateData(base: number, points = 12) {
  return Array.from({ length: points }, (_, i) => ({
    time: `${i + 1}h`,
    value: Math.max(0, Math.min(100, base + (Math.random() - 0.5) * 20)),
  }));
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  color: string;
  bgColor: string;
  percentage: number;
}

function MetricCard({ icon, label, value, unit, color, bgColor, percentage }: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, boxShadow: "var(--shadow-md)" }}
      style={{
        background: "var(--color-card)",
        borderRadius: "1rem",
        padding: "1.25rem",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "0.75rem",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            background: bgColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "0.72rem",
            color: "var(--color-primary)",
            fontWeight: "600",
          }}
        >
          <TrendingUp size={12} />
          Live
        </span>
      </div>
      <div
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.6rem",
          fontWeight: "700",
          color: "var(--color-text-primary)",
          lineHeight: 1,
          marginBottom: "4px",
        }}
      >
        <motion.span
          key={value}
          initial={{ opacity: 0.5, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {value}
        </motion.span>
        <span style={{ fontSize: "0.9rem", fontWeight: "400", marginLeft: "4px" }}>
          {unit}
        </span>
      </div>
      <p
        style={{
          fontSize: "0.78rem",
          color: "var(--color-text-secondary)",
          marginBottom: "12px",
        }}
      >
        {label}
      </p>
      {/* Progress bar */}
      <div
        style={{
          height: "4px",
          borderRadius: "999px",
          background: "var(--color-border)",
          overflow: "hidden",
        }}
      >
        <motion.div
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            height: "100%",
            background: color,
            borderRadius: "999px",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function DashboardPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [metrics, setMetrics] = useState({
    moisture: 72,
    water: 82,
    light: 91,
  });

  const [chartData, setChartData] = useState(generateData(68));

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        moisture: Math.max(40, Math.min(95, prev.moisture + (Math.random() - 0.5) * 5)),
        water: Math.max(30, Math.min(100, prev.water + (Math.random() - 0.5) * 3)),
        light: Math.max(50, Math.min(100, prev.light + (Math.random() - 0.5) * 4)),
      }));
      setChartData((prev) => [
        ...prev.slice(1),
        { time: "now", value: Math.max(40, Math.min(95, 68 + (Math.random() - 0.5) * 20)) },
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        padding: "6rem 2rem",
        background: "var(--color-mint)",
      }}
      ref={ref}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <span
            style={{
              display: "inline-block",
              background: "var(--color-primary)",
              color: "white",
              padding: "6px 16px",
              borderRadius: "999px",
              fontSize: "0.78rem",
              fontWeight: "600",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Live Dashboard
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
            Real-time plant health at a glance.
          </h2>
        </motion.div>

        {/* Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{
            background: "var(--color-card)",
            borderRadius: "1.5rem",
            padding: "2rem",
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--color-border)",
          }}
        >
          {/* Dashboard Header bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.15rem",
                  fontWeight: "700",
                  color: "var(--color-text-primary)",
                }}
              >
                🌱 My Pot Garden
              </p>
              <p style={{ fontSize: "0.78rem", color: "var(--color-text-secondary)" }}>
                3 devices connected · Last sync: just now
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "var(--color-mint)",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#4caf50",
                  animation: "pulse-glow 2s infinite",
                }}
              />
              <span
                style={{
                  fontSize: "0.78rem",
                  fontWeight: "600",
                  color: "var(--color-primary)",
                }}
              >
                All systems healthy
              </span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.6fr",
              gap: "1.5rem",
              alignItems: "start",
            }}
            className="dashboard-grid"
          >
            {/* Metric Cards Column */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <MetricCard
                icon={<Droplets size={18} color="var(--color-primary)" />}
                label="Soil Moisture"
                value={Math.round(metrics.moisture).toString()}
                unit="%"
                color="var(--color-primary)"
                bgColor="var(--color-mint)"
                percentage={metrics.moisture}
              />
              <MetricCard
                icon={<Zap size={18} color="#4bb8e8" />}
                label="Water Tank"
                value={Math.round(metrics.water).toString()}
                unit="%"
                color="#4bb8e8"
                bgColor="rgba(75,184,232,0.12)"
                percentage={metrics.water}
              />
              <MetricCard
                icon={<Sun size={18} color="var(--color-accent)" />}
                label="Light Intensity"
                value={Math.round(metrics.light).toString()}
                unit="%"
                color="var(--color-accent)"
                bgColor="rgba(244,162,97,0.12)"
                percentage={metrics.light}
              />
            </div>

            {/* Chart Column */}
            <div>
              <div style={{ marginBottom: "1rem" }}>
                <p
                  style={{
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    color: "var(--color-text-primary)",
                    marginBottom: "2px",
                  }}
                >
                  Moisture History
                </p>
                <p style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>
                  Last 12 hours · Updated every 2s
                </p>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[20, 100]}
                    tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }}
                    axisLine={false}
                    tickLine={false}
                    width={32}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "10px",
                      fontSize: "12px",
                      boxShadow: "var(--shadow-soft)",
                    }}
                    labelStyle={{ color: "var(--color-text-secondary)" }}
                    itemStyle={{ color: "var(--color-primary)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="var(--color-primary)"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: "var(--color-primary)",
                      stroke: "white",
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
