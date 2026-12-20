'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/** One picture in a use-case card: a photo or a scene's screenshot, or a placeholder that says
 * what should be pictured there until a real one is added. */
export type CardSlide =
  | {
      src: string;
      alt: string;
      /** A short name shown over the picture: the scene, the device, the size. */
      label?: string;
      /** A short muted clip that plays while the slide is up; `src` is its poster. */
      video?: string;
      /** 'contain' for a scene's screenshot, shown whole on a dark ground; photos fill the box. */
      fit?: 'cover' | 'contain';
      position?: string;
    }
  | { placeholder: string; label?: string };

const INTERVAL_MS = 4500;

export function CardSlideshow({
  slides,
  delay = 0,
  className,
}: {
  slides: CardSlide[];
  /** The first change waits this much longer, so the cards on a page don't all change at once. */
  delay?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setStill(true);
  }, []);

  const current = slides[index];
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);
  const playsVideo = 'video' in current && Boolean(current.video) && !still;

  // A video slide moves on when its clip ends; anything else after the interval.
  useEffect(() => {
    if (paused || still || playsVideo || slides.length < 2) return;
    const wait = INTERVAL_MS + (first.current ? delay : 0);
    first.current = false;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), wait);
    return () => clearTimeout(t);
  }, [index, paused, still, playsVideo, slides.length, delay]);

  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i === index && !still) {
        video.currentTime = 0;
        video.play().catch(() => setStill(true));
      } else {
        video.pause();
      }
    });
  }, [index, still]);

  return (
    <div
      className={cn('group relative aspect-[4/3] w-full overflow-hidden bg-neutral-950', className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => {
        const shown = i === index;
        const layer = cn('absolute inset-0 h-full w-full transition-opacity duration-700', shown ? 'opacity-100' : 'opacity-0');
        if ('placeholder' in slide) {
          return (
            <div
              key={`placeholder-${i}`}
              aria-hidden={!shown}
              className={cn(
                layer,
                'flex flex-col items-center justify-center gap-2 bg-fd-muted px-8 pb-8 text-center text-sm text-fd-muted-foreground',
                '[background-image:repeating-linear-gradient(135deg,transparent_0_12px,rgb(127_127_127/0.08)_12px_24px)]',
              )}
            >
              <Camera className="size-6 opacity-60" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider">Picture to come</span>
              <span className="max-w-xs text-balance">{slide.placeholder}</span>
            </div>
          );
        }
        const fit = slide.fit === 'contain' ? 'object-contain' : 'object-cover';
        return slide.video ? (
          <video
            key={slide.src}
            ref={(el) => {
              videos.current[i] = el;
            }}
            src={slide.video}
            poster={slide.src}
            muted
            playsInline
            preload="metadata"
            role="img"
            aria-label={slide.alt}
            onEnded={() => {
              if (!paused) setIndex((n) => (n + 1) % slides.length);
              else videos.current[i]?.play().catch(() => {});
            }}
            className={cn(layer, fit)}
          />
        ) : (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            style={slide.position ? { objectPosition: slide.position } : undefined}
            className={cn(layer, fit)}
          />
        );
      })}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2.5 pt-8">
        <span className="truncate text-xs font-medium text-white">{current.label ?? ''}</span>
        {slides.length > 1 ? (
          <span className="pointer-events-auto flex shrink-0 gap-1.5">
            {slides.map((slide, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show picture ${i + 1}${slide.label ? `: ${slide.label}` : ''}`}
                onClick={() => setIndex(i)}
                className={cn(
                  'size-1.5 cursor-pointer rounded-full transition-colors',
                  i === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70',
                )}
              />
            ))}
          </span>
        ) : null}
      </div>
      {/* Previous and next show while the pointer is over the picture, on keyboard focus, and always
          where there is no hover (a phone). */}
      {slides.length > 1
        ? ([
            { step: -1, label: 'Previous picture', Icon: ChevronLeft, side: 'left-2' },
            { step: 1, label: 'Next picture', Icon: ChevronRight, side: 'right-2' },
          ] as const).map(({ step, label, Icon, side }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className={cn(
                'absolute top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full',
                'bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/70',
                'focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100',
                side,
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </button>
          ))
        : null}
    </div>
  );
}
