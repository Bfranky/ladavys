"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  PhoneCall,
  User,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { BUSINESS, PRODUCTS } from "@/lib/data";
import { PHONE_HREF, waLink } from "@/lib/whatsapp";

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState(PRODUCTS[0].name);
  const [note, setNote] = useState("");

  function copyValue(label: string, value: string) {
    navigator.clipboard?.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2200);
  }

  function handleQuickEnquiry(e: FormEvent) {
    e.preventDefault();
    const lines = [
      `Hello ${BUSINESS.name},`,
      name ? `My name is ${name}.` : "",
      phone ? `Phone: ${phone}` : "",
      `Product: ${product}`,
      note ? `Message: ${note}` : "Please share today's availability and price.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(waLink(lines), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden rounded-t-[48px] bg-forest py-16 text-cream sm:rounded-t-[64px] sm:py-24 lg:pl-[120px]"
    >
      <Image
        src="/images/contact-bg.svg"
        alt=""
        fill
        className="object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-forest/85"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="VISIT OR MESSAGE US"
          title="Ready when you are."
          subtitle="Reach Daniel Effiong directly by phone, WhatsApp, or visit us at Big Junction in Uyo."
          dark
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Floating glass contact card */}
          <div className="flex flex-col justify-between rounded-card border border-cream/30 bg-cream/10 p-6 shadow-float backdrop-blur-md sm:p-8 lg:col-span-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
                  <User className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-yolk">
                    Contact Person
                  </p>
                  <p className="text-lg font-bold text-cream">
                    {BUSINESS.contactPerson}
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-yolk">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={PHONE_HREF}
                      className="text-lg font-bold text-cream hover:underline"
                    >
                      {BUSINESS.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("phone", BUSINESS.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-cream/30 px-3 text-xs font-semibold text-cream hover:bg-cream/10"
                >
                  {copied === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-yolk" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-yolk">
                      Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="break-all text-base font-bold text-cream hover:underline"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("email", BUSINESS.email)}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-cream/30 px-3 text-xs font-semibold text-cream hover:bg-cream/10"
                >
                  {copied === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-yolk" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-yolk">
                    Address
                  </p>
                  <p className="text-base text-cream/90">{BUSINESS.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-yolk px-5 text-sm font-bold text-forest"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={waLink(
                  "Hello La Davys Venture, I would like to place an order."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-cream/70 px-5 text-sm font-semibold text-cream hover:bg-cream/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-cream/40 px-5 text-sm font-semibold text-cream hover:bg-cream/10 sm:w-auto"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right: Quick WhatsApp Enquiry Form + Map Link Card */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <form
              onSubmit={handleQuickEnquiry}
              className="space-y-4 rounded-card border border-cream/30 bg-cream p-6 text-forest shadow-float sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold text-forest">
                Quick WhatsApp Order Form
              </h3>
              <p className="text-sm text-forest/75">
                Fill this in and it opens WhatsApp with your message ready to
                send.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="q-name"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-forest/80"
                  >
                    Your Name
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    placeholder="e.g. Iniobong"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="min-h-[48px] w-full rounded-[20px] border border-forest/20 bg-cream px-4 text-sm text-forest"
                  />
                </div>
                <div>
                  <label
                    htmlFor="q-phone"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-forest/80"
                  >
                    Phone Number
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    placeholder="080..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-h-[48px] w-full rounded-[20px] border border-forest/20 bg-cream px-4 text-sm text-forest"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="q-product"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-forest/80"
                >
                  Product
                </label>
                <select
                  id="q-product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="min-h-[48px] w-full rounded-[20px] border border-forest/20 bg-cream px-4 text-sm text-forest"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="q-note"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-forest/80"
                >
                  Quantity / Message
                </label>
                <textarea
                  id="q-note"
                  rows={2}
                  placeholder="e.g. 10 crates of fresh eggs"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-[20px] border border-forest/20 bg-cream p-3.5 text-sm text-forest"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-yolk px-6 text-base font-bold text-forest shadow-float transition-transform active:scale-[0.97]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
