"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, PhoneCall } from "lucide-react";
import { PHONE_HREF, waLink } from "@/lib/whatsapp";

const FLOATING_CARDS = [
  {
    src: "/images/hero-eggs.svg",
    label: "Fresh Eggs",
    alt: "Fresh brown eggs in crates (sample image)",
    rotate: "-4deg",
    offset: "mt-0",
    duration: 5.5,
  },
  {
    src: "/images/hero-chicks.svg",
    label: "Day-Old Chicks",
    alt: "Healthy day-old chicks (sample image)",
    rotate: "3deg",
    offset: "mt-10",
    duration: 6.4,
  },
  {
    src: "/images/hero-bird.svg",
    label: "Live Birds",
    alt: "Healthy poultry bird on farm (sample image)",
    rotate: "-2deg",
    offset: "mt-4",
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
      className="relative overflow-hidden bg-forest pb-24 pt-16 text-cream sm:pb-28 sm:pt-24 lg:min-h-[88vh] lg:pl-[120px]"
      style={{
        borderBottomLeftRadius: "64px",
        borderBottomRightRadius: "64px",
      }}
    >
      {/* Background image + Forest Green gradient overlay */}
      <Image
        src="/images/hero-farm.svg"
        alt="La Davys Venture poultry farm landscape (sample image)"
        fill
        priority
        className="object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(11,59,46,0.92) 0%, rgba(11,59,46,0.75) 55%, rgba(11,59,46,0.45) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left copy */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-yolk">
            FARM-DIRECT · UYO, AKWA IBOM
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.06] text-cream">
            Fresh from our farm to your table.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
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
              className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border-2 border-cream/75 px-8 text-base font-semibold text-cream transition-colors hover:bg-cream/10 active:scale-[0.97]"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          <p className="mt-7 text-sm font-medium text-cream/80">
            CAC Registered (6918072) · Since 2023 · Uyo
          </p>
        </motion.div>

        {/* Right floating cards */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-5">
          {FLOATING_CARDS.map((card) => (
            <motion.div
              key={card.label}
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
              className={`${card.offset} relative overflow-hidden rounded-[28px] border border-cream/40 bg-cream/15 p-2 shadow-float backdrop-blur-md`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px]">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="mt-2 block rounded-full bg-cream/80 px-2.5 py-1 text-center text-[11px] font-bold text-forest backdrop-blur-sm sm:text-xs">
                {card.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
