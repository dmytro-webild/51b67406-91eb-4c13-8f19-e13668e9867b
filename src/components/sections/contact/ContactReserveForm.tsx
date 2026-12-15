import { useId, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import PeelSticker from "@/components/animation/PeelSticker";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactLabels = {
  name?: string;
  email?: string;
  date?: string;
  guests?: string;
  note?: string;
};

type ContactReserveFormProps = {
  label?: string;
  title?: string;
  description?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  details?: string[];
  imageSrc?: string;
  imageAlt?: string;
  stickerText?: string;
  labels?: ContactLabels;
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactReserveForm = ({
  label = "Order Groceries",
  title = "Place Your Home Delivery Order",
  description = "Contact Sohail General Store today for quick delivery of rice, daalls, ghee, masalas, snacks, and cosmetics in Abbas Colony Main Bazar Jagna, Gujranwala.",
  submitText = "Submit Grocery Order",
  successText = "Thank you! We received your order and will call to confirm.",
  sendingText = "Submitting...",
  errorText = "Could not send. Please call 03456541412 directly.",
  details = [],
  imageSrc = "https://img.b2bpic.net/free-photo/spice-market-scene-people-shopping-stall-with-colorful-spices-mosaic-lamps_23-2152002838.jpg",
  imageAlt = "Spice market scene: people shopping at a stall with colorful spices and mosaic lamps",
  stickerText = "Free Delivery",
  labels,
  edges = "both",
  topColor = "var(--background)",
  ariaLabel,
  className,
}: ContactReserveFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => {
    formRef.current?.reset();
  });
  const uid = useId();

  const fieldLabels = {
    name: labels?.name || "Full Name",
    email: labels?.email || "Phone / WhatsApp Number",
    date: labels?.date || "Delivery Date",
    guests: labels?.guests || "Total Order Weight / Items",
    note: labels?.note || "Grocery Items List / Address in Abbas Colony",
  };

  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative isolate z-[1] overflow-x-clip bg-deep text-deep-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        top && "pt-[calc(var(--wave-h)*0.6)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-deep" />}

      <div className="relative mx-auto w-[var(--container)] py-[var(--section-space)]">
        {label && (
          <PopWords
            text={label}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[6deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-secondary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,#000)] [paint-order:stroke_fill]"
          />
        )}
        {title && (
          <PopWords
            text={title}
            tag="h2"
            size="var(--text-h2)"
            className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-deep-foreground [overflow-wrap:break-word]"
          />
        )}
        {description && (
          <p className="mt-3 max-w-2xl text-[length:var(--text-body-lg)] leading-[1.35] text-deep-foreground/80">
            {description}
          </p>
        )}

        <div className={cn("mt-[calc(var(--section-space)*0.5)] grid grid-cols-1 items-start gap-[calc(var(--gap)*4)]", imageSrc && "md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]")}>
          <form ref={formRef} onSubmit={form.onSubmit} className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.4vw,2.25rem)]">
            {form.honeypot}
            <div className="flex flex-col">
              <label htmlFor={`${uid}-name`} className="sr-only">{fieldLabels.name}</label>
              <input
                id={`${uid}-name`}
                name="name"
                required
                autoComplete="name"
                placeholder={fieldLabels.name}
                className="w-full min-w-0 border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.05em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor={`${uid}-email`} className="sr-only">{fieldLabels.email}</label>
              <input
                id={`${uid}-email`}
                name="phone"
                type="text"
                required
                placeholder={fieldLabels.email}
                className="w-full min-w-0 border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.05em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label htmlFor={`${uid}-date`} className="sr-only">{fieldLabels.date}</label>
                <input
                  id={`${uid}-date`}
                  name="date"
                  type="text"
                  placeholder={fieldLabels.date}
                  className="w-full min-w-0 border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.05em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor={`${uid}-guests`} className="sr-only">{fieldLabels.guests}</label>
                <input
                  id={`${uid}-guests`}
                  name="guests"
                  type="text"
                  placeholder={fieldLabels.guests}
                  className="w-full min-w-0 border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.05em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <label htmlFor={`${uid}-note`} className="sr-only">{fieldLabels.note}</label>
              <textarea
                id={`${uid}-note`}
                name="note"
                required
                rows={3}
                placeholder={fieldLabels.note}
                className="w-full min-w-0 resize-none border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.05em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
              />
            </div>

            <button
              type="submit"
              disabled={form.sent || form.sending}
              className="btn-primary mt-[0.5rem] w-full max-w-full cursor-pointer rounded-full bg-secondary shadow-none hover:rounded-full text-secondary-foreground disabled:cursor-default"
            >
              {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : submitText}
            </button>
            <p role="status" className="sr-only">{form.sent ? successText : form.failed ? errorText : ""}</p>
          </form>

          <div className="flex flex-col gap-6">
            {imageSrc && (
              <div className="relative min-w-0">
                <NudgeOnLeave
                  rotate={3}
                  wobble
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,#fff)] md:aspect-auto md:h-[18rem]"
                >
                  <Media
                    src={imageSrc}
                    alt={imageAlt}
                    aria-hidden={!imageAlt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 size-full object-cover"
                  />
                </NudgeOnLeave>
                {stickerText && (
                  <PeelSticker
                    imageSrc="https://img.b2bpic.net/free-photo/wooden-bowl-full-with-raw-rice-black_114579-59766.jpg"
                    imageAlt={stickerText}
                    rotate={-12}
                    className="absolute -bottom-[clamp(1rem,2vw,2rem)] -left-[clamp(1rem,2vw,2rem)] z-10 aspect-square w-[clamp(6rem,12vw,10rem)]"
                  />
                )}
              </div>
            )}

            {details.length > 0 && (
              <div className="rounded-[var(--radius-card)] bg-deep-foreground/10 p-6 backdrop-blur-sm">
                <h3 className="mb-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-secondary">
                  Store Contact Info
                </h3>
                <ul className="flex flex-col gap-2 font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-snug">
                  {details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span>•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactReserveForm;
