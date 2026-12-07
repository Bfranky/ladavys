"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const CHECKLIST = [
  "Farm-direct freshness",
  "Bulk and retail orders",
  "Reliable local supply",
];

export function About() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-24 lg:pl-[120px]"
    >
      {/* Faint decorative egg outline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 260"
        className="pointer-events-none absolute -right-12 top-16 h-64 w-52 text-forest/[0.06]"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <path d="M100 15 C150 15 185 95 185 155 C185 215 148 245 100 245 C52 245 15 215 15 155 C15 95 50 15 100 15 Z" />
      </svg>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left image collage */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative grid grid-cols-12 gap-4 lg:col-span-6"
        >
          <div className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-tl-[110px] rounded-tr-[40px] rounded-br-[110px] rounded-bl-[40px] shadow-float">
            <Image
              src="/images/about-1.svg"
              alt="La Davys Venture poultry farm care (sample image)"
              fill
              className="object-cover"
            />
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-4 pt-8">
            <div className="relative aspect-square overflow-hidden rounded-full shadow-float">
              <Image
                src="/images/about-2.svg"
                alt="Freshly sorted brown eggs (sample image)"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-float">
              <Image
                src="/images/about-3.svg"
                alt="Agricultural produce supply in Uyo (sample image)"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating gold badge */}
          <div className="absolute bottom-6 left-4 rounded-full bg-yolk px-5 py-2.5 text-sm font-bold text-forest shadow-float">
            Since 2023
          </div>
        </motion.div>

        {/* Right text */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="lg:col-span-6"
        >
          <SectionHeading
            eyebrow="ABOUT LA DAVYS VENTURE"
            title="A steady farm partner for homes, vendors and growers."
          />

          <p className="mt-5 text-base leading-relaxed text-forest/85 sm:text-lg">
            Founded in 2023 in Uyo, Akwa Ibom State, La Davys Venture supplies
            fresh eggs, day-old chicks, live birds, processed chicken, and
            livestock feed to households, food businesses, and fellow farmers.
          </p>
          <p className="mt-4 text-base leading-relaxed text-forest/85 sm:text-lg">
            Led by Daniel Effiong from our base at 1 Ifa Atai, Big Junction, we
            focus on clean handling, honest communication, and simple ordering
            whether you need one crate or regular bulk supply.
          </p>

          <ul className="mt-7 space-y-3">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-3 font-medium">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
