"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { waLink } from "@/lib/whatsapp";

const STEPS = [
  {
    num: "1",
    title: "Choose your product",
    text: "Pick from fresh eggs, day-old chicks, live birds, processed chicken or livestock feed.",
  },
  {
    num: "2",
    title: "Send us a message or call",
    text: "Tap any WhatsApp or Call button to confirm today's price and quantity with Daniel Effiong.",
  },
  {
    num: "3",
    title: "Pay and receive",
    text: "Complete payment via Cash, POS or Bank Transfer and collect at Big Junction or arrange delivery.",
  },
];

export function HowToOrder() {
  const shouldReduce = useReducedMotion();
  const orderHref = waLink(
    "Hello La Davys Venture, I would like to start an order."
  );

  return (
    <section className="py-16 sm:py-24 lg:pl-[120px]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="HOW TO ORDER"
          title="Three quick steps to your order."
          centered
        />

        <div className="relative mt-14">
          {/* Dotted curved path on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 top-10 hidden h-20 w-full text-yolk lg:block"
            fill="none"
          >
            <path
              d="M 100 50 Q 320 5 500 50 T 900 50"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="8 10"
            />
          </svg>

          <div className="relative z-10 grid gap-6 lg:grid-cols-3">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={shouldReduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  ease: "easeOut",
                  delay: idx * 0.08,
                }}
                className="rounded-card bg-cream p-7 text-center shadow-float ring-1 ring-forest/10"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yolk font-display text-2xl font-bold text-forest shadow-float">
                  {step.num}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-forest">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/85">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-yolk px-8 text-base font-bold text-forest shadow-float transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Start Your Order</span>
          </a>
        </div>
      </div>
    </section>
  );
}
