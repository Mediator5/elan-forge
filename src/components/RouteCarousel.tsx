'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';

export type RouteSlide = {
  src: string;
  alt: string;
  title: string;
  meta: string;
  stats?: { label: string; value: string }[];
};

const EASE = [0.16, 1, 0.3, 1] as const;
const AUTOPLAY_MS = 6500;

export function RouteCarousel({ slides }: { slides: RouteSlide[] }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = slides.length;

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + count) % count, step]),
    [count],
  );
  const jump = (to: number) => setState(([i]) => [to, to > i ? 1 : -1]);

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, count, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const slide = slides[index];
  const offset = reduce ? 0 : 60;

  return (
    <div
      className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Community walk routes"
    >
      {/* Caption + controls */}
      <div className="order-2 lg:order-1">
        <p className="font-display text-5xl text-gold-300 md:text-6xl">
          {String(index + 1).padStart(2, '0')}
          <span className="text-2xl text-cream-200/35 md:text-3xl">
            {' '}
            / {String(count).padStart(2, '0')}
          </span>
        </p>

        <div className="mt-8 min-h-[200px]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <h3 className="font-display text-3xl text-cream-100 md:text-4xl">{slide.title}</h3>
              <span className="mt-5 block h-px w-10 bg-gold-400" />
              <p className="mt-5 max-w-md text-sm leading-relaxed text-cream-200/70">{slide.meta}</p>

              {slide.stats && (
                <dl className="mt-8 grid max-w-md grid-cols-3 gap-px overflow-hidden border border-cream-200/10 bg-cream-200/10">
                  {slide.stats.map((s) => (
                    <div key={s.label} className="bg-forest-950 p-4 text-center">
                      <dd className="font-display text-2xl text-gold-300">{s.value}</dd>
                      <dt className="mt-2 text-[10px] uppercase tracking-widest2 text-cream-200/50">
                        {s.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center gap-6">
          <div className="flex gap-3">
            <ArrowButton direction="prev" onClick={() => go(-1)} />
            <ArrowButton direction="next" onClick={() => go(1)} />
          </div>
          <div className="flex items-center gap-3">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Show route ${i + 1}: ${s.title}`}
                aria-current={i === index}
                className="group py-3"
              >
                <span
                  className={`block h-px transition-all duration-500 ${
                    i === index ? 'w-12 bg-gold-400' : 'w-6 bg-cream-200/30 group-hover:bg-cream-200/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Phone-framed screenshot */}
      <div className="order-1 mx-auto w-full max-w-[320px] lg:order-2 lg:w-[340px] lg:max-w-none">
        <div className="relative rounded-[2.4rem] border border-gold-400/30 bg-forest-900 p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.9rem] bg-forest-950">
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d >= 0 ? offset : -offset, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d: number) => ({ x: d >= 0 ? -offset : offset, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="absolute inset-0 cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1024px) 320px, 340px"
                  className="pointer-events-none select-none object-contain"
                  draggable={false}
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-5 text-center text-[10px] uppercase tracking-widest2 text-cream-200/40">
          Swipe or use the arrows
        </p>
      </div>
    </div>
  );
}

function ArrowButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous route' : 'Next route'}
      className="flex h-12 w-12 items-center justify-center border border-cream-200/25 text-cream-100 transition-colors duration-500 hover:border-gold-400 hover:text-gold-300"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={direction === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}
