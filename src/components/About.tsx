"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const TAGS = [
  { label: "Outgoing", className: "text-base rotate-[-2deg]" },
  { label: "Approachable", className: "text-sm rotate-[1.5deg] mt-3" },
  { label: "Travel Lover", className: "text-base rotate-[-1deg] mt-1" },
  { label: "Foodie", className: "text-[13px] rotate-[2.5deg] mt-4" },
  { label: "Curious", className: "text-sm rotate-[-3deg] mt-2" },
  { label: "Thoughtful", className: "text-base rotate-[1deg] mt-1" },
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
  const [collected, setCollected] = useState<string[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [overDrop, setOverDrop] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [flash, setFlash] = useState(false);
  const [snoopyError, setSnoopyError] = useState(false);

  const dropZoneRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const dragInfo = useRef({ startX: 0, startY: 0 });

  const setTagRef = (label: string) => (el: HTMLButtonElement | null) => {
    if (el) tagRefs.current.set(label, el);
    else tagRefs.current.delete(label);
  };

  const isInDropZone = (x: number, y: number) => {
    const zone = dropZoneRef.current;
    if (!zone) return false;
    const r = zone.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>, label: string) => {
    if (collected.includes(label) || celebrating) return;
    e.preventDefault();
    dragInfo.current = { startX: e.clientX, startY: e.clientY };
    setDragging(label);
    const el = tagRefs.current.get(label);
    if (el) {
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = "9999";
      el.style.transition = "none";
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>, label: string) => {
    if (dragging !== label) return;
    const dx = e.clientX - dragInfo.current.startX;
    const dy = e.clientY - dragInfo.current.startY;
    const el = tagRefs.current.get(label);
    if (el) {
      el.style.transform = `translate(${dx}px, ${dy}px) scale(1.1)`;
    }
    setOverDrop(isInDropZone(e.clientX, e.clientY));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>, label: string) => {
    if (dragging !== label) return;
    const over = isInDropZone(e.clientX, e.clientY);
    const el = tagRefs.current.get(label);

    if (over) {
      setCollected((prev) => {
        const next = [...prev, label];
        if (next.length === TAGS.length) {
          setTimeout(() => setCelebrating(true), 200);
        }
        return next;
      });
      setFlash(true);
      setTimeout(() => setFlash(false), 300);
    } else if (el) {
      el.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
      el.style.transform = "translate(0px, 0px) scale(1)";
      setTimeout(() => {
        el.style.transition = "";
        el.style.zIndex = "";
      }, 400);
    }

    setDragging(null);
    setOverDrop(false);
  };

  const reset = () => {
    setCollected([]);
    setCelebrating(false);
    setSnoopyError(false);
  };

  return (
    <section id="about" className="px-8 py-12 md:px-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            About <span className="font-hand text-accent">Me</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            A brand marketer focused on overseas markets — turning consumer insights
            into integrated campaigns and KOL strategies across consumer electronics
            and consumer brands.
          </p>

          {/* 标签拖拽游戏区 */}
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-6">
            {/* 散落标签区 */}
            <div className="flex flex-1 flex-wrap gap-x-8 gap-y-5">
              {TAGS.filter((t) => !collected.includes(t.label)).map((tag) => (
                <button
                  key={tag.label}
                  ref={setTagRef(tag.label)}
                  type="button"
                  onPointerDown={(e) => handlePointerDown(e, tag.label)}
                  onPointerMove={(e) => handlePointerMove(e, tag.label)}
                  onPointerUp={(e) => handlePointerUp(e, tag.label)}
                  className={`${tag.className} cursor-grab touch-none select-none rounded-full bg-accent px-5 py-2 font-medium text-ink transition-shadow ${
                    dragging === tag.label
                      ? "cursor-grabbing opacity-90 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
                      : "shadow-none"
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* 收集框 */}
            <div className="relative w-full lg:w-[280px]">
              {celebrating && (
                <div className="absolute bottom-full left-1/2 z-30 mb-6 flex -translate-x-1/2 flex-col items-center">
                  {snoopyError ? (
                    <span className="text-[120px] leading-none">🐶</span>
                  ) : (
                    <Image
                      src="/images/snoopy.png"
                      alt="Snoopy"
                      width={130}
                      height={150}
                      onError={() => setSnoopyError(true)}
                      style={{
                        transform: "scale(1)",
                        transition: "transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                      }}
                      className="object-contain"
                    />
                  )}
                  <div
                    className="relative mt-3 max-w-[240px] rounded-2xl border border-[#e0e0e0] bg-white px-6 py-4 text-center text-sm text-ink"
                    style={{ animation: "bubble-in 0.4s ease-out 0.3s both" }}
                  >
                    {"🎉 Congratulations! You've collected all my tags!"}
                    <span className="absolute -top-[6px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-[#e0e0e0] bg-white" />
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-3 cursor-pointer text-sm text-[#999] underline underline-offset-4"
                  >
                    Play again ↺
                  </button>
                </div>
              )}

              <div
                ref={dropZoneRef}
                className={`relative min-h-[200px] w-full rounded-2xl p-4 ${
                  overDrop
                    ? "border-2 border-solid border-accent bg-[#c8ff00]/10"
                    : "border-2 border-dashed border-[#cccccc] bg-white/50"
                }`}
                style={flash ? { animation: "drop-flash 0.3s ease-out" } : undefined}
              >
                <span className="absolute right-3 top-2 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-ink">
                  {collected.length}/6
                </span>
                {collected.length === 0 ? (
                  <p className="pt-10 text-center text-sm text-[#999]">Drag tags here ✨</p>
                ) : (
                  <div className="flex flex-wrap gap-2 pt-6">
                    {collected.map((label) => (
                      <span key={label} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-ink">
                        {label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 照片拼贴 */}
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
