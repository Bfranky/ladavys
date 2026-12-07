"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Feather, Layers, MessageSquareHeart, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const REASONS = [
  {
    icon: Feather,
    title: "Farm-direct freshness",
    text: "Eggs, chicks, birds and processed chicken sourced straight from our farm in Uyo.",
  },
  {
    icon: Layers,
    title: "Bulk and retail friendly",
    text: "Order a single crate for your home or arrange steady supply for your shop or farm.",
  },
  {
    icon: Wallet,
    title: "Flexible payment",
    text: "Pay smoothly with Cash, POS or Bank Transfer when you collect or receive.",
  },
  {
    icon: MessageSquareHeart,
    title: "Easy phone & WhatsApp ordering",
    text: "Speak directly with Daniel Effiong and team without complicated forms.",
  },
];

export function WhyUs() {
  const shouldReduce = useReducedMotion();

  return (
    <section id="why-us" className="relative py-10">
      {/* Top river wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-[64px] w-full sm:h-[96px]"
          aria-hidden="true"
        >
          <path
            fill="#F5B83D"
            fillOpacity="0.35"
            d="M0,56 C240,104 480,10 720,52 C960,94 1200,20 1440,64 L1440,120 L0,120 Z"
          />
          <path
            fill="#0B3B2E"
            d="M0,80 C240,36 480,112 720,74 C960,36 1200,104 1440,70 L1440,120 L0,120 Z"
          />
        </svg>
      </div>

      <div className="relative overflow-hidden bg-forest py-16 text-cream sm:py-20">
        {/* Drifting faint egg outline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 260"
          className="pointer-events-none absolute -left-10 bottom-4 h-64 w-52 text-cream/[0.06]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M100 15 C150 15 185 95 185 155 C185 215 148 245 100 245 C52 245 15 215 15 155 C15 95 50 15 100 15 Z" />
        </svg>

        <div className="relative z-10 lg:pl-[112px]">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="WHY CHOOSE US"
            title="Simple, honest poultry & feed supply."
            dark
            centered
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map(({ icon: Icon, title, text }, idx) => (
              <motion.div
                key={title}
                initial={shouldReduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  ease: "easeOut",
                  delay: idx * 0.08,
                }}
                className="rounded-card border border-cream/25 bg-cream/10 p-6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-2"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-yolk text-forest">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-cream">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/85">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </div>

      {/* Bottom river wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-[64px] w-full rotate-180 sm:h-[96px]"
          aria-hidden="true"
        >
          <path
            fill="#F5B83D"
            fillOpacity="0.35"
            d="M0,56 C240,104 480,10 720,52 C960,94 1200,20 1440,64 L1440,120 L0,120 Z"
          />
          <path
            fill="#0B3B2E"
            d="M0,80 C240,36 480,112 720,74 C960,36 1200,104 1440,70 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </section>
  );
}
