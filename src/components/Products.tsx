import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { PRODUCTS } from "@/lib/data";

export function Products() {
  return (
    <section
      id="products"
      className="relative overflow-hidden rounded-[48px] bg-forest-tint py-16 sm:rounded-[64px] sm:py-24 lg:pl-[112px]"
    >
      <Image
        src="/images/bg-farm.jpg"
        alt=""
        fill
        className="object-cover opacity-15"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="OUR PRODUCTS"
          title="What We Supply"
          subtitle="Tap any product to send a direct WhatsApp enquiry for today's availability and pricing."
          centered
        />

        {/* Mobile snap carousel -> Tablet 2 cols -> Desktop 6-col grid with 3 top + 2 centered bottom */}
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-6 lg:gap-6">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
