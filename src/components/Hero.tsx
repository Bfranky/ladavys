"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, PhoneCall } from "lucide-react";
import { PHONE_HREF, waLink } from "@/lib/whatsapp";

const FLOATING_CARDS = [
  {
    src: "/images/prod-eggs.jpg",
    label: "Fresh Eggs",
    alt: "Fresh brown eggs in farm cartons",
    rotate: "-3deg",
    offset: "mt-0",
    duration: 5.5,
  },
  {
    src: "/images/prod-chicks.jpg",
    label: "Day-Old Chicks",
    alt: "Healthy fluffy day-old chicks in brooder",
    rotate: "2.5deg",
    offset: "mt-8 lg:mt-10",
    duration: 6.4,
  },
  {
    src: "/images/prod-birds.jpg",
    label: "Live Birds",
    alt: "Healthy poultry birds raised on the farm",
    rotate: "-2deg",
    offset: "mt-3 lg:mt-4",
    duration: 7.0,
  },
];

export function Hero() {
  const shouldReduce = useReducedMotion();
  const orderUrl = waLink(
    "Hello La Davys Venture, I would like to place an order."
  );

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-forest pb-28 pt-16 text-cream sm:pb-32 sm:pt-24 lg:min-h-[88vh] lg:py-28 lg:pl-[112px]"
      style={{
        borderBottomLeftRadius: "64px",
        borderBottomRightRadius: "64px",
      }}
    >
      {/* Real Hero Farm Background Image + Forest Green gradient overlay */}
      <Image
        src="/images/hero-farm.jpg"
        alt="La Davys Venture healthy poultry flock on the farm"
        fill
        priority
        className="object-cover object-center opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(11,59,46,0.95) 0%, rgba(11,59,46,0.82) 48%, rgba(11,59,46,0.42) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left copy */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-yolk">
            FARM-DIRECT · UYO, AKWA IBOM
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[1.06] text-cream">
            Fresh from our farm to your table.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
            Eggs, day-old chicks, live birds, processed chicken and livestock
            feed, supplied in Uyo and beyond.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-yolk px-8 text-base font-bold text-forest shadow-float transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href={PHONE_HREF}
              className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border-2 border-cream/80 bg-forest/30 px-8 text-base font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream/15 active:scale-[0.97]"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          <p className="mt-7 text-sm font-medium text-cream/85">
            CAC Registered (6918072) · Since 2023 · Uyo
          </p>
        </motion.div>

        {/* Right floating real photo cards */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-6 lg:gap-5">
          {FLOATING_CARDS.map((card) => (
            <motion.a
              key={card.label}
              href="#products"
              animate={
                shouldReduce
                  ? undefined
                  : { y: [0, -6, 0] }
              }
              transition={{
                duration: card.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ rotate: card.rotate }}
              className={`${card.offset} group relative block overflow-hidden rounded-[26px] border border-cream/45 bg-cream/20 p-2 shadow-float backdrop-blur-md transition-transform duration-300 hover:scale-[1.03] lg:rounded-[30px] lg:p-2.5`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] lg:rounded-[22px]">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="mt-2 block rounded-full bg-cream/90 px-2.5 py-1.5 text-center text-[11px] font-bold text-forest shadow-sm backdrop-blur-sm sm:text-xs">
                {card.label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
