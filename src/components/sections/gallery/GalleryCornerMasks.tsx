import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useImageReady } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords, { backOut } from "@/components/animation/PopWords";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string; caption?: string };

type GalleryCornerMasksProps = {
  label?: string;
  title?: string;
  items?: Photo[];
  ariaLabel?: string;
  className?: string;
};

const TILTS = [5, -5, 8, -6, 4, -7, 6, -4];
const POPS = [-14, 12, -9, 15, -11, 10, -15, 8];

const StickerPop = ({ reduce, pop, delay, children }: { reduce: boolean; pop: number; delay: number; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 40, rotate: pop }}
      animate={inView && ready ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : undefined}
      transition={{ duration: 0.5, ease: backOut(2.2), delay }}
    >
      {children}
    </motion.div>
  );
};

const GalleryCornerMasks = ({
  label = "Our Special Rice Collection",
  title = "6 Premium Basmati Rice Varieties Available Daily",
  items = [],
  ariaLabel,
  className,
}: GalleryCornerMasksProps) => {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel || title || "Gallery"}
      className={cn("relative isolate overflow-x-clip px-[var(--gutter)] py-[var(--section-space)] bg-background text-foreground", className)}
    >
      <div className="mx-auto flex w-full max-w-[var(--container)] flex-col items-center">
        {label && (
          <PopWords
            text={label}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[5deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill]"
          />
        )}
        {title && (
          <PopWords
            text={title}
            tag="h2"
            size="calc(var(--text-h1)*0.85)"
            className="w-full max-w-[75vw] text-center text-balance max-md:max-w-full font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0.067em)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
          />
        )}

        <ul
          className={cn(
            "flex w-full flex-wrap items-start justify-center gap-x-[calc(var(--gap)*2.5)] gap-y-[calc(var(--gap)*4)] px-[calc(var(--gap)*0.5)] [--photo-gap:calc(var(--gap)*2.5)]",
            (label || title) && "mt-[calc(var(--section-space)*0.7)]"
          )}
        >
          {items.map((item, i) => {
            const tilt = TILTS[i % TILTS.length];
            return (
              <li
                key={i}
                className={cn(
                  "basis-[calc((100%-var(--photo-gap))/2)] md:basis-[calc((100%-2*var(--photo-gap))/3)] lg:basis-[calc((100%-2*var(--photo-gap))/3)]",
                  i % 2 === 1 && "mt-[calc(var(--gap)*2)] md:mt-[calc(var(--gap)*3)]"
                )}
              >
                <StickerPop reduce={!!reduce} pop={POPS[i % POPS.length]} delay={(i % 4) * 0.1}>
                  <NudgeOnLeave rotate={tilt} className="relative w-full">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] shadow-[0_0_0_clamp(3px,0.35vw,6px)_var(--title-stroke-color,#fff)] bg-card">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt || item.caption || ""}
                        aria-hidden={!item.imageAlt && !item.caption}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="size-full object-cover"
                      />
                    </div>
                    {item.caption && (
                      <p
                        style={{ rotate: `${-tilt - 2}deg` }}
                        className="absolute -top-[0.55em] left-[0.35em] z-10 max-w-[calc(100%-0.7em)] text-balance font-[family-name:var(--font-display,var(--font-heading))] text-[length:max(1.15rem,calc(var(--text-h3)*0.85))] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill] [overflow-wrap:anywhere]"
                      >
                        {item.caption}
                      </p>
                    )}
                  </NudgeOnLeave>
                </StickerPop>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default GalleryCornerMasks;
