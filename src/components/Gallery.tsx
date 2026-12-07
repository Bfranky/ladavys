"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { GALLERY_ITEMS } from "@/lib/data";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden rounded-[48px] bg-forest py-16 text-cream sm:rounded-[64px] sm:py-24 lg:pl-[112px]"
    >
      <Image
        src="/images/bg-farm.jpg"
        alt=""
        fill
        className="object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-forest/80"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FARM GALLERY"
          title="Inside La Davys Venture"
          subtitle="A closer look at our fresh eggs, day-old chicks, live birds, and daily farm supply in Uyo."
          dark
          centered
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative aspect-square overflow-hidden ${item.radiusClass} shadow-float transition-transform duration-300 hover:-translate-y-1.5`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-3 bottom-3 hidden rounded-full bg-forest/80 px-3 py-1.5 text-center text-xs font-medium text-cream opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 lg:block">
                {item.caption}
              </span>
              <span className="sr-only">View {item.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest/95 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setActiveIndex(null)}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-yolk text-forest shadow-float"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setActiveIndex(
                (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              )
            }
            className="mr-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div className="max-w-xl text-center">
            <div className="relative aspect-[4/3] w-[75vw] max-w-lg overflow-hidden rounded-[32px] bg-cream shadow-float">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-sm font-medium text-cream/90">
              {activeItem.caption}
            </p>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={() =>
              setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
            }
            className="ml-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
