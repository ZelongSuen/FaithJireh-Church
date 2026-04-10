"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent
} from "framer-motion";

const LivingMap = dynamic(() => import("../components/LivingMap"), { ssr: false });

const chronicles = [
  { id: "c1", year: "2012" },
  { id: "c2", year: "2016" },
  { id: "c3", year: "2020" },
  { id: "c4", year: "2025" }
];

function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const text = useMemo(() => {
    return now.toLocaleString("zh-CN", {
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }, [now]);

  return <span className="clock">{text}</span>;
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const step = 74;
  const minY = -(chronicles.length - 1) * step;
  const dragY = useMotionValue(0);
  const smoothY = useSpring(dragY, { stiffness: 280, damping: 34, mass: 0.5 });
  const progressIndex = useTransform(smoothY, [minY, 0], [chronicles.length - 1, 0]);
  const yearYOffset = useTransform(smoothY, [minY, 0], [18, -18]);
  const dragStartRef = useRef(0);

  useMotionValueEvent(progressIndex, "change", (value) => {
    const next = Math.max(0, Math.min(chronicles.length - 1, Math.round(value)));
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const pickByY = (y) => {
    const normalized = Math.min(0, Math.max(minY, y));
    const index = Math.round(Math.abs(normalized) / step);
    return Math.max(0, Math.min(chronicles.length - 1, index));
  };

  const snapToIndex = (index) => {
    const clamped = Math.max(0, Math.min(chronicles.length - 1, index));
    setActiveIndex(clamped);
    dragY.set(-(clamped * step));
  };

  return (
    <main className="sanctuary-root">
      <section className="identity-layer">
        <motion.div
          className="glass-panel hero-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="tiny-label">数字圣殿</p>
          <h1>Faith Jireh Christian Church</h1>
          <p className="hero-copy">
            以纯净、安静、现代的空间语言，承载信仰的记忆、当下与足迹。
          </p>
          <div className="btn-row">
            <Link href="/gallery" className="stained-btn">
              我们的见证
            </Link>
            <Link href="/footprints" className="stained-btn alt">
              查看生命足迹
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="timeline-layer">
        <div className="glass-panel section-shell">
          <h2>核心纪事时间轴</h2>
          <p className="section-intro">拖动左侧节点，时间将按年份平滑吸附切换。</p>

          <div className="timeline-grid">
            <div className="timeline-dragger">
              <div className="line-core" />
              <motion.div
                drag="y"
                dragConstraints={{ top: minY, bottom: 0 }}
                dragElastic={0.08}
                style={{ y: smoothY }}
                onDragStart={() => {
                  dragStartRef.current = dragY.get();
                }}
                onDrag={(_, info) => {
                  dragY.set(dragStartRef.current + info.offset.y);
                }}
                onDragEnd={(_, info) => {
                  const index = pickByY(dragStartRef.current + info.offset.y);
                  snapToIndex(index);
                }}
                className="drag-node-wrap"
              >
                {chronicles.map((entry, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={`timeline-node ${isActive ? "active" : ""}`}
                      onClick={() => snapToIndex(index)}
                    >
                      <span>{entry.year}</span>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            <motion.article className="timeline-detail blank-canvas">
              <div className="axis-overlay">
                <div className="h-axis" />
                <div className="v-axis" />
              </div>
              <motion.div
                key={chronicles[activeIndex].id}
                className="year-chip"
                style={{ y: yearYOffset }}
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
              >
                {chronicles[activeIndex].year}
              </motion.div>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="map-layer">
        <LivingMap />
      </section>

      <footer className="glass-panel sanctuary-footer">
        <div>
          <p className="footer-title">使命宣言</p>
          <p>
            我们以爱、真理与行动，见证基督，服事城市，建造门徒，让信仰成为可触摸的盼望。
          </p>
        </div>
        <div className="presence">
          <span className="presence-label">实时同在</span>
          <LiveClock />
        </div>
      </footer>
    </main>
  );
}
