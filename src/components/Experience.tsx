"use client";

import { useState } from "react";
import { experiences } from "@/data/experience";
import type { Experience } from "@/data/types";

function FlipCard({ exp }: { exp: Experience }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      className="group h-[360px] cursor-pointer outline-none"
      style={{ perspective: "1200px" }}
      onClick={toggle}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${exp.company} experience card`}
    >
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        {/* 正面 */}
        <div
          className="absolute inset-0 overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.12),0_24px_60px_rgba(0,0,0,0.10)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div
            className="h-[220px] w-full bg-[#fafafa]"
            style={{
              backgroundImage: `url(${exp.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
            role="img"
            aria-label={exp.company}
          />
          <div className="p-5">
            <h3 className="font-display text-xl font-bold text-ink">{exp.company}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{exp.role}</p>
            <p className="mt-1 text-xs text-muted">{exp.period}</p>
          </div>
          <span className="absolute bottom-3 right-4 text-sm text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            hovering →
          </span>
        </div>

        {/* 背面 */}
        <div
          className="absolute inset-0 flex h-full flex-col rounded-md bg-[#fffef8] p-5"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex h-full flex-col border-l-[3px] border-accent pl-4">
            <h3 className="font-hand text-2xl text-ink">{exp.company}</h3>
            <ul
              className="mt-3 flex-1 space-y-2 overflow-hidden text-[13px] leading-[2.1] text-muted"
              style={{ textAlign: "justify" }}
            >
              {exp.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <span className="text-sm text-muted">← back</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="px-8 py-12 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">Experience</h2>
      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-9">
        {experiences.map((exp) => (
          <FlipCard key={exp.company} exp={exp} />
        ))}
      </div>
    </section>
  );
}
