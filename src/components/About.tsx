"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const tags = [
  { label: "Outgoing", className: "text-base rotate-[-2deg]" },
  { label: "Approachable", className: "text-sm rotate-[1deg] mt-2" },
  { label: "Travel Lover", className: "text-base rotate-[-1deg] mt-3" },
  { label: "Foodie", className: "text-[13px] rotate-[2deg] mt-1" },
  { label: "Curious", className: "text-sm rotate-[-3deg] mt-2" },
  { label: "Thoughtful", className: "text-base rotate-[1.5deg]" },
];

const photos = [
  {
    src: "/images/education/education-1.jpg",
    alt: "Life 1",
    width: 132,
    height: 176,
    imgClass: "h-[128px] w-[96px] md:h-[176px] md:w-[132px]",
    pos: "left-[30%] top-[6%] z-[3] rotate-[-5deg]",
  },
  {
    src: "/images/education/education-2.jpg",
    alt: "Life 2",
    width: 120,
    height: 180,
    imgClass: "h-[135px] w-[90px] md:h-[180px] md:w-[120px]",
    pos: "left-[50%] top-[8%] z-[2] rotate-[7deg] md:left-[54%]",
  },
  {
    src: "/images/education/education-3.jpg",
    alt: "Life 3",
    width: 150,
    height: 225,
    imgClass: "h-[158px] w-[105px] md:h-[225px] md:w-[150px]",
    pos: "left-[14%] top-[36%] z-[4] rotate-[-8deg] md:left-[16%]",
  },
  {
    src: "/images/education/education-4.jpg",
    alt: "Life 4",
    width: 132,
    height: 176,
    imgClass: "h-[128px] w-[96px] md:h-[176px] md:w-[132px]",
    pos: "left-[44%] top-[40%] z-[3] rotate-[6deg] md:left-[48%]",
  },
  {
    src: "/images/education/education-5.jpg",
    alt: "Life 5",
    width: 126,
    height: 189,
    imgClass: "h-[135px] w-[90px] md:h-[189px] md:w-[126px]",
    pos: "left-[62%] top-[50%] z-[2] rotate-[-3deg] md:left-[70%]",
  },
];

export default function About() {
  const [active, setActive] = useState<Set<string>>(new Set());
  const [visible, setVisible] = useState(false);
  const tagAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tagAreaRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = (label: string) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  return (
    <section id="about" className="px-8 py-12 md:px-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            About <span className="font-hand text-accent">Me</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            A brand marketer focused on overseas markets — turning consumer insights
            into integrated campaigns and KOL strategies across consumer electronics
            and consumer brands.
          </p>
          <div ref={tagAreaRef} className="mt-10 flex w-[85%] flex-wrap gap-x-3 gap-y-2">
            {tags.map((tag, i) => {
              const isActive = active.has(tag.label);
              return (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => toggle(tag.label)}
                  className={`${tag.className} cursor-pointer rounded-full px-5 py-2 font-medium transition-[background-color,color,translate] duration-200 ${
                    isActive
                      ? "bg-ink text-white"
                      : "bg-accent text-ink hover:-translate-y-0.5 hover:bg-[#b8ee00]"
                  }`}
                  style={{
                    opacity: visible ? 1 : 0,
                    animation: visible ? `tag-in 0.4s ease-out ${i * 0.1}s forwards` : "none",
                  }}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full md:aspect-[5/6]">
          {photos.map((photo) => (
            <div key={photo.src} className={`absolute ${photo.pos}`}>
              <div className="bg-white p-2 pb-7 shadow-[0_2px_8px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.04)]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 768px) 35vw, 150px"
                  className={`object-cover ${photo.imgClass}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
