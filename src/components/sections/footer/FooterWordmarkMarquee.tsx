import { useEffect, useRef, useState, useId } from "react";
import { motion, useAnimate, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLinkItem = { label: string; href?: string };

type FooterColumn = {
  title: string;
  items: FooterLinkItem[];
};

type Item = { imageSrc: string; imageAlt?: string; cutout?: boolean };

type FooterWordmarkMarqueeProps = {
  wordmark?: string;
  stickerText?: string;
  newsletterTitle?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  submitText?: string;
  imageSrc?: string;
  imageAlt?: string;
  caption?: string;
  columns?: FooterColumn[];
  copyright?: string;
  credit?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const LANES = [
  { left: "12%", size: "w-[11vw] max-md:w-[20vw]" },
  { left: "34%", size: "w-[9vw] max-md:w-[17vw]" },
  { left: "56%", size: "w-[12vw] max-md:w-[21vw]" },
  { left: "80%", size: "w-[13vw] max-md:w-[22vw]" },
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const JuggleItem = ({ item, index, active }: { item: Item; index: number; active: boolean }) => {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const lane = LANES[index % LANES.length];

  useEffect(() => {
    if (!active) return;
    let alive = true;
    let current: { stop: () => void } | null = null;
    const loop = async () => {
      await sleep(index * 550 + rand(0, 400));
      while (alive && scope.current) {
        const up = rand(0.9, 1.3);
        const down = up * rand(1.15, 1.5);
        const total = up + down;
        const side = Math.random() > 0.5 ? 1 : -1;
        const x0 = side * rand(2, 7);
        const x1 = -side * rand(8, 24);
        const spin = rand(220, 600) * (Math.random() > 0.5 ? 1 : -1);
        const el = scope.current;
        const room = (el.parentElement?.clientHeight ?? 0) - el.offsetHeight * 1.25;
        const peak = Math.max(el.offsetHeight * 0.5, Math.min(window.innerHeight * rand(0.38, 0.6), room));
        const low = window.innerHeight * 0.22;
        current = animate(
          el,
          { y: [low, -peak, low], x: [`${x0}vw`, `${x1}vw`], rotate: [0, spin], scale: [0.9, 1, 1], opacity: [0, 1, 1, 0] },
          {
            duration: total,
            scale: { duration: total, times: [0, 0.18 / total, 1], ease: [0.25, 0.46, 0.45, 0.94] },
            y: { duration: total, times: [0, up / total, 1], ease: [[0.215, 0.61, 0.355, 1], [0.55, 0.055, 0.675, 0.19]] },
            x: { duration: total, ease: "easeInOut" },
            rotate: { duration: total, ease: "linear" },
            opacity: { duration: total, times: [0, 0.18 / total, 1 - 0.25 / total, 1], ease: "linear" },
          }
        );
        await current;
        if (!alive) return;
        await sleep(rand(200, 900));
      }
    };
    loop();
    return () => {
      alive = false;
      current?.stop();
    };
  }, [active, animate, index, scope]);

  return (
    <div ref={scope} aria-hidden="true" style={{ left: lane.left, opacity: 0 }} className={cn("pointer-events-none absolute bottom-0 aspect-square -translate-x-1/2", lane.size)}>
      <div className="size-full overflow-hidden rounded-full shadow-[0_0_0_0.4vw_var(--title-stroke-color,#fff)]">
        <Media src={item.imageSrc} alt="" className="size-full object-cover" decoding="async" />
      </div>
    </div>
  );
};

const RollLink = ({ text, href }: { text: string; href?: string }) => {
  if (!href) {
    return <span className="font-[family-name:var(--font-heading)] text-[length:max(1.2rem,calc(var(--text-h3)*0.65))] leading-[1.05] uppercase text-foreground">{text}</span>;
  }
  return (
    <a href={href} className="group block whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:max(1.2rem,calc(var(--text-h3)*0.65))] leading-[1.05] uppercase">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-300 group-hover:-translate-y-full">{text}</div>
        <div aria-hidden="true" className="absolute inset-x-0 top-full text-primary transition-transform duration-300 group-hover:-translate-y-full">
          {text}
        </div>
      </div>
    </a>
  );
};

const FooterWordmarkMarquee = ({
  wordmark = "Sohail General Store",
  newsletterTitle = "Get Daily Rate Updates & Offers",
  emailLabel = "Mobile / WhatsApp Number*",
  submitText = "Get Rate Updates",
  imageSrc = "https://img.b2bpic.net/free-photo/product-branding-packaging_23-2150965869.jpg",
  imageAlt = "Product branding packaging",
  caption = "/ Abbas Colony Main Bazar Jagna, Gujranwala, Punjab, Pakistan",
  columns = [],
  copyright = "© 2026 Sohail General Store. All rights reserved.",
  credit = "Abbas Colony Main Bazar Jagna, Gujranwala.",
  successText = "Thank you! We will update you with current grocery prices.",
  sendingText = "Submitting...",
  errorText = "Could not register. Please call 03456541412 directly.",
  ariaLabel,
  className,
}: FooterWordmarkMarqueeProps) => {
  const ref = useRef<HTMLElement>(null);
  const markBox = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, { margin: "0px 0px -10% 0px" });
  const [size, setSize] = useState<number | null>(null);
  const uid = useId();

  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => {
    formRef.current?.reset();
  });

  const defaultItems: Item[] = [
    { imageSrc: imageSrc || "https://img.b2bpic.net/free-photo/elderly-woman-shopping-customer-day_23-2151638518.jpg", imageAlt },
    { imageSrc: "https://img.b2bpic.net/free-photo/top-view-raw-rice-inside-bag-grey-surface_140725-90599.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/pasta-nests-wooden-board-with-flour-eggs-olive-oil_114579-37315.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/top-view-crackers-bowls-white-wooden-horizontal-1_176474-1230.jpg" },
  ];

  useEffect(() => {
    const box = markBox.current;
    if (!box) return;
    const fit = () => {
      const mark = box.firstElementChild as HTMLElement | null;
      if (!mark) return;
      const current = parseFloat(getComputedStyle(mark).fontSize);
      const width = mark.scrollWidth;
      if (!width || !current) return;
      setSize(Math.min((current * box.clientWidth) / width, window.innerWidth * 0.35));
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [wordmark]);

  return (
    <footer aria-label={ariaLabel || `${wordmark} footer`} ref={ref} className={cn("relative isolate overflow-hidden pt-[var(--section-space)] text-foreground bg-background border-t border-border", className)}>
      <div className="relative z-20 mx-auto w-[var(--container)]">
        {/* Newsletter & Columns */}
        <div className="mb-[calc(var(--section-space)*0.6)] grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-12 items-start">
          <div className="flex flex-col gap-4">
            <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-primary">
              {newsletterTitle}
            </h3>
            <form ref={formRef} onSubmit={form.onSubmit} className="flex flex-col gap-3">
              {form.honeypot}
              <div className="flex flex-col">
                <label htmlFor={`${uid}-phone`} className="sr-only">{emailLabel}</label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  required
                  placeholder={emailLabel}
                  className="w-full min-w-0 border-b border-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] uppercase tracking-wider text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />
              </div>
              <button
                type="submit"
                disabled={form.sent || form.sending}
                className="btn-primary mt-2 self-start"
              >
                {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : submitText}
              </button>
            </form>
          </div>

          {columns.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {columns.map((col, idx) => (
                <div key={idx} className="flex flex-col gap-3">
                  <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-primary">
                    {col.title}
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {col.items.map((linkItem, lIdx) => (
                      <li key={lIdx}>
                        <RollLink text={linkItem.label} href={linkItem.href} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-[calc(var(--gap)*3)] gap-y-[var(--gap)]">
          <p className="font-[family-name:var(--font-heading)] text-[length:max(1.2rem,calc(var(--text-h3)*0.65))] leading-[1.05] uppercase text-muted-foreground">{caption}</p>
          {copyright && <p className="font-[family-name:var(--font-heading)] text-[length:max(1.2rem,calc(var(--text-h3)*0.65))] leading-[1.05] uppercase text-muted-foreground">{copyright}</p>}
        </div>

        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "" }}
          transition={{ duration: 0.9, ease: [0.165, 0.84, 0.44, 1], delay: 0.25 }}
          className="mt-[calc(var(--gap)*1.5)] h-[2px] origin-left bg-border"
        />

        {credit && (
          <p className="mt-[calc(var(--gap)*1.5)] font-[family-name:var(--font-heading)] text-[length:max(1.2rem,calc(var(--text-h3)*0.65))] leading-[1.05] uppercase text-muted-foreground">{credit}</p>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[15]">
        {defaultItems.slice(0, LANES.length).map((item, i) => (
          <JuggleItem key={i} item={item} index={i} active={visible && !reduce} />
        ))}
      </div>

      <div ref={markBox} className="relative z-10 mx-auto mt-[6vw] w-[var(--container)] -mb-[0.26em]" style={size ? { fontSize: `${size}px` } : undefined}>
        <PopWords
          text={wordmark}
          tag="p"
          split="chars"
          overshoot={2.6}
          duration={0.75}
          margin="0px"
          className={cn(
            "mx-auto w-max whitespace-nowrap text-center font-[family-name:var(--font-display,var(--font-heading))] leading-[0.8] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*1)_var(--title-stroke-color,#fff)] [paint-order:stroke_fill]",
            size ? "text-[length:1em]" : "text-[length:var(--text-display)]"
          )}
        />
      </div>
    </footer>
  );
};

export default FooterWordmarkMarquee;
