import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useImageReady } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords, { backOut } from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Product = {
  name: string;
  price?: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  cutout?: boolean;
  href?: string;
};

type CtaButton = {
  text: string;
  href?: string;
};

type ProductBestsellerTrackProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Product[];
  button?: CtaButton;
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-2.5, 2, -1.5, 3, -3, 1.5];

const ShelfCard = ({ item, index, buyText }: { item: Product; index: number; buyText?: string }) => {
  const reduce = useReducedMotion();
  const tilt = TILTS[index % TILTS.length];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { scale: 0.8, rotate: tilt * 2.4 }}
      animate={inView && ready ? { scale: 1, rotate: 0 } : undefined}
      transition={{ duration: 0.45, ease: backOut(2.2), delay: (index % 4) * 0.1 }}
      className="flex w-full [container-type:inline-size] sm:w-[calc((100%-var(--shelf-gap))/2)] lg:w-[calc((100%-2*var(--shelf-gap))/3)] xl:w-[calc((100%-3*var(--shelf-gap))/4)]"
    >
      <NudgeOnLeave rotate={tilt} className="flex w-full">
        <article className="kit-card flex w-full flex-col p-[5cqw] bg-card text-foreground rounded-[var(--radius-card)] shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,#fff)]">
          <div className="aspect-square w-full overflow-hidden rounded-[var(--radius-image)] bg-muted/20">
            <Media
              src={item.imageSrc}
              alt={item.imageAlt || item.name}
              aria-hidden={!item.imageAlt && !item.name}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={cn("size-full object-cover")}
            />
          </div>
          <h3
            className="relative z-10 -mt-[0.9em] max-w-full self-center -rotate-[3deg] rounded-[0.35em] bg-primary px-[0.55em] pt-[0.35em] pb-[0.2em] text-center font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-primary-foreground shadow-[0_0_0_1.2cqw_var(--title-stroke-color,#fff)] [overflow-wrap:anywhere]"
          >
            {item.name}
          </h3>
          {item.description && (
            <p className="mt-[4cqw] text-center text-[length:var(--text-body)] leading-[1.3] text-muted-foreground">{item.description}</p>
          )}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-[4cqw] pt-[5cqw]">
            {item.price && (
              <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-primary">
                {item.price}
              </p>
            )}
            {buyText && (
              <a href={item.href || "#contact-reserve-form"} className="btn-primary ml-auto min-h-0 py-[0.45em] text-[length:var(--text-body)]">
                {buyText}
              </a>
            )}
          </div>
        </article>
      </NudgeOnLeave>
    </motion.div>
  );
};

const ProductBestsellerTrack = ({
  label = "/ Kitchen & Home Essentials",
  title = "Rice, Pulses, Ghee, Masalas, Snacks & Cosmetics",
  description = "Stock up on authentic Pakistani food staples and daily home products from Sohail General Store in Jagna, Gujranwala.",
  items = [],
  button,
  edges = "both",
  topColor = "var(--background)",
  ariaLabel,
  className,
}: ProductBestsellerTrackProps) => {
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";

  return (
    <section
      aria-label={ariaLabel || title}
      className={cn(
        "relative isolate z-[1] bg-secondary text-secondary-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        top && "pt-[calc(var(--wave-h)*0.6)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-secondary" />}

      <div className="relative mx-auto w-full max-w-[var(--container)] px-[var(--gutter)] py-[var(--section-space)]">
        <div className="mx-auto flex max-w-[64rem] flex-col items-center text-center">
          {label && (
            <PopWords
              text={label}
              tag="p"
              className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[6deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill]"
            />
          )}
          {title && (
            <PopWords
              text={title}
              tag="h2"
              size="var(--text-h1)"
              className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0.067em)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
            />
          )}
          {description && (
            <MaskedLineReveal
              text={description}
              tag="p"
              delay={0.25}
              duration={1.4}
              stagger={0.15}
              from="100%"
              ease={[0.23, 1, 0.32, 1]}
              margin=""
              className="mt-[calc(var(--gap)*2)] w-full max-w-[34rem] text-[length:var(--text-body-lg)] leading-[1.35]"
            />
          )}
        </div>

        <div className="mt-[calc(var(--section-space)*0.7)] flex flex-wrap justify-center gap-x-[var(--shelf-gap)] gap-y-[calc(var(--shelf-gap)*1.5)] [--shelf-gap:calc(var(--gap)*2.5)]">
          {items.map((item, index) => (
            <ShelfCard key={index} item={item} index={index} buyText={button?.text} />
          ))}
        </div>

        {button && (
          <div className="mt-[calc(var(--section-space)*0.6)] flex justify-center">
            <a href={button.href || "#contact-reserve-form"} className="btn-primary">
              {button.text}
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductBestsellerTrack;
