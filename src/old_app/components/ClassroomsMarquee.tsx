"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// Apni local images yahan daalo (public/classrooms/ folder me rakho)
const IMAGES = [
  { src: "/classrooms/1.jpeg", alt: "Students attending a live batch session" },
  { src: "/classrooms/2.jpeg", alt: "Classroom full of students during training" },
  { src: "/classrooms/3.jpeg", alt: "Trainer teaching a large batch" },
    { src: "/classrooms/4.jpeg", alt: "Trainer teaching a large batch" },
      { src: "/classrooms/5.jpeg", alt: "Trainer teaching a large batch" },
        { src: "/classrooms/6.jpeg", alt: "Trainer teaching a large batch" },
          { src: "/classrooms/7.jpeg", alt: "Trainer teaching a large batch" },
            { src: "/classrooms/8.jpeg", alt: "Trainer teaching a large batch" },
              { src: "/classrooms/9.jpeg", alt: "Trainer teaching a large batch" },
                { src: "/classrooms/10.jpeg", alt: "Trainer teaching a large batch" },
  // { src: "/classrooms/4.jpg", alt: "..." },
];

const COPIES = 4; // seamless loop ke liye list repeat hoti hai
const SPEED = 0.6; // px per frame (~36px/sec). Zyada = tez

export default function ClassroomsMarquee() {
  const trackRef = useRef(null);
  const pos = useRef(0);
  const boost = useRef(0);
  const paused = useRef(false);
  const setWidth = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const measure = () => {
      setWidth.current = track.scrollWidth / COPIES;
    };
    measure();
    window.addEventListener("resize", measure);

    let raf;
    const tick = () => {
      const auto = paused.current || reduceMotion ? 0 : SPEED;
      const step = boost.current * 0.12;
      boost.current -= step;
      if (Math.abs(boost.current) < 0.5) boost.current = 0;

      pos.current += auto + step;

      const w = setWidth.current;
      if (w > 0) pos.current = ((pos.current % w) + w) % w;

      track.style.transform = `translate3d(${-pos.current}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const slide = (dir) => {
    const card = trackRef.current?.querySelector("li");
    const cardW = (card?.offsetWidth ?? 300) + 16;
    boost.current += dir * cardW;
  };

  const arrowBtn =
    "grid h-[26px] w-[26px] place-items-center rounded-full border border-[#d5dbe8] bg-white p-0 text-[#5b7fb8] transition-colors hover:border-[#1b2a5c] hover:bg-[#1b2a5c] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b2a5c]";

  return (
    <section
      aria-labelledby="classrooms-title"
      className="overflow-hidden bg-white pb-10 pt-14 text-center font-[family-name:var(--font-poppins)]"
    >
    <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#e3a008]">
  Life at Lone Star Academy
</p>
<h2 id="classrooms-title" className="m-0 text-[26px] font-bold leading-tight text-[#1b2a5c] sm:text-[34px]">
  Inside Our Classrooms
</h2>
<p className="mx-auto mb-7 mt-2.5 max-w-[560px] px-5 text-xs leading-relaxed text-gray-500">
  Hands-on training, live practice and mentors who guide you in person.
  Take a look at what a regular day in our classrooms feels like.
</p>

      <div
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
        onTouchEnd={() => (paused.current = false)}
        className="w-full overflow-hidden pb-3.5 pt-1.5 [-webkit-mask-image:linear-gradient(to_right,transparent_0,#000_4%,#000_96%,transparent_100%)] [mask-image:linear-gradient(to_right,transparent_0,#000_4%,#000_96%,transparent_100%)]"
      >
        <ul
          ref={trackRef}
          className="m-0 flex w-max list-none gap-4 p-0 will-change-transform"
        >
          {Array.from({ length: COPIES }).flatMap((_, copy) =>
            IMAGES.map((img, i) => (
              <li
                key={`${copy}-${i}`}
                aria-hidden={copy > 0}
                className="relative aspect-[4/3] w-[80vw] max-w-[340px] min-w-[240px] flex-none overflow-hidden rounded-2xl bg-slate-200 shadow-[0_6px_18px_rgba(27,42,92,0.12)]"
              >
                <Image
                  src={img.src}
                  alt={copy === 0 ? img.alt : ""}
                  fill
                  sizes="(max-width: 640px) 80vw, 340px"
                  draggable={false}
                  className="pointer-events-none select-none object-cover"
                />
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="mt-2.5 flex justify-center gap-2.5">
        <button
          type="button"
          onClick={() => slide(-1)}
          aria-label="Previous photos"
          className={arrowBtn}
        >
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
            <path
              d="M15 5l-7 7 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => slide(1)}
          aria-label="Next photos"
          className={arrowBtn}
        >
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
            <path
              d="M9 5l7 7-7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}