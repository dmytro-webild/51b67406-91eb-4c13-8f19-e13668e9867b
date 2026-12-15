import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords, { backOut } from "@/components/animation/PopWords";
import PeelSticker from "@/components/animation/PeelSticker";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };

type HeroWordmarkWindowProps = {
  title?: string;
  description?: string;
  primaryButton?: Cta;
  imageSrc?: string;
  imageAlt?: string;
  leftLabel?: string;
  rightLabel?: string;
  marquee?: string[];
  introDelay?: number;
  handoff?: boolean;
  ariaLabel?: string;
  className?: string;
};

const SLOTS = [
  { tilt: -7, place: "lg:left-[4vw] lg:top-[22%] lg:w-[17vw]" },
  { tilt: 6, place: "lg:right-[4vw] lg:top-[14%] lg:w-[16vw]" },
  { tilt: -4, place: "lg:right-[12vw] lg:bottom-[6%] lg:w-[13vw]" },
  { tilt: 5, place: "lg:left-[13vw] lg:bottom-[5%] lg:w-[12vw]" },
];

const HeroWordmarkWindow = ({
  title = "Sohail General Store",
  description = "Your trusted neighborhood Kiryana & Superstore in Abbas Colony Main Bazar Jagna, Gujranwala.",
  primaryButton,
  imageSrc = "https://img.b2bpic.net/free-photo/husband-wife-zero-waste-supermarket-checkout-counter-with-shopping-basket-full-organic-food-customers-waiting-their-pantry-staples-be-weighted-with-electronic-scale-local-shop_482257-69682.jpg",
  imageAlt = "Husband and wife at zero waste supermarket checkout counter with shopping basket full of organic food. Customers waiting",
  leftLabel = "/ Jagna Gujranwala",
  rightLabel = "/ Explore Items",
  marquee = ["4-6 Rice Varieties", "Clean Daalls & Pulses", "Sufi & Dalda Oils & Ghee", "National & Shan Spices", "Lays & Biscuits"],
  introDelay = 0,
  ariaLabel,
  className,
}: HeroWordmarkWindowProps) => {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel || "Hero"}
      className={cn(
        "relative isolate overflow-x-clip pt-[calc(var(--section-space)*1.5)] pb-[var(--section-space)] text-foreground lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center bg-background",
        className
      )}
    >
      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {leftLabel && (
          <PopWords
            text={leftLabel}
            tag="p"
            immediate
            delay={introDelay}
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[5deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill]"
          />
        )}

        <PopWords
          text={title}
          tag="h1"
          immediate
          delay={introDelay + 0.15}
          size="var(--hero-size)"
          className="w-full max-w-full text-balance lg:max-w-[65vw] [--hero-size:min(var(--text-display),13vw)] lg:[--hero-size:min(var(--text-display),9.5vw)] font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0.067em)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
        />

        {description && (
          <MaskedLineReveal
            text={description}
            tag="p"
            immediate
            delay={introDelay + 0.4}
            duration={1.4}
            stagger={0.15}
            from="100%"
            ease={[0.23, 1, 0.32, 1]}
            className="mt-[calc(var(--gap)*2)] w-full max-w-[40rem] text-[length:var(--text-body-lg)] leading-[1.35]"
          />
        )}

        {primaryButton && (
          <a href={primaryButton.href || "#contact-reserve-form"} className="btn-primary mt-[calc(var(--gap)*2.5)]">
            {primaryButton.text}
          </a>
        )}
      </div>

      <div className="relative mx-auto mt-[calc(var(--gap)*4)] flex w-[var(--container)] justify-center lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:w-full">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.4, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: backOut(2.2), delay: introDelay + 0.45 }}
          className="relative w-[80%] max-w-[20rem] lg:pointer-events-auto lg:absolute lg:max-w-none lg:left-[5vw] lg:top-[22%] lg:w-[18vw]"
        >
          <NudgeOnLeave rotate={SLOTS[0].tilt} className="aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))]">
            <Media src={imageSrc} alt={imageAlt} aria-hidden={!imageAlt} draggable={false} className="size-full object-cover" decoding="async" />
          </NudgeOnLeave>
        </motion.div>

        {rightLabel && (
          <PeelSticker
            imageSrc="https://img.b2bpic.net/free-photo/white-rice-inside-wooden-cup-high-quality-photo_114579-77822.jpg"
            imageAlt={rightLabel}
            rotate={-8}
            delay={introDelay + 0.8}
            className="absolute -top-[4vw] right-[8%] z-10 aspect-square w-[18vw] max-w-[8rem] lg:pointer-events-auto lg:top-[18%] lg:right-[6vw] lg:w-[9.5vw] lg:max-w-none"
          />
        )}
      </div>

      {marquee && marquee.length > 0 && (
        <div className="mt-[calc(var(--section-space)*0.8)] overflow-hidden border-y border-border bg-secondary py-[0.8rem] text-secondary-foreground">
          <motion.div
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            className="flex w-max whitespace-nowrap"
          >
            {Array.from({ length: 6 }, (_, idx) => (
              <p key={idx} className="shrink-0 pr-[2em] font-mono text-[length:var(--text-label)] uppercase tracking-[0.15em]">
                {marquee.join(" // ")} //
              </p>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default HeroWordmarkWindow;
