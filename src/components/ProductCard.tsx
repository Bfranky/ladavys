"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { ProductItem } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

export function ProductCard({
  product,
  index,
}: {
  product: ProductItem;
  index: number;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      className={`group flex min-w-[82%] snap-center flex-col justify-between rounded-card bg-cream p-3 shadow-float transition-all duration-300 hover:-translate-y-2 hover:shadow-floatHover sm:min-w-0 lg:col-span-2 ${
        index === 3 ? "lg:col-start-2" : ""
      }`}
    >
      <div>
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[26px]">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-cream/85 px-3 py-1 text-xs font-bold text-forest backdrop-blur-sm">
            {product.tag}
          </span>
        </div>

        <div className="px-3 pb-2 pt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-forest/65">
            Ask for today&apos;s price
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-forest">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-forest/85">
            {product.description}
          </p>
        </div>
      </div>

      <div className="px-3 pb-3 pt-4">
        <a
          href={waLink(product.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-yolk px-5 text-sm font-bold text-forest transition-transform active:scale-[0.97]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </motion.article>
  );
}
