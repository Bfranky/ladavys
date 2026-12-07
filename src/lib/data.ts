export const BUSINESS = {
  name: "La Davys Venture",
  industry: "Agribusiness, poultry and livestock supply",
  founded: "2023",
  cac: "6918072",
  contactPerson: "Daniel Effiong",
  address: "1 Ifa Atai, Big Junction, Uyo, Akwa Ibom State, Nigeria",
  phone: "+234 701 057 6009",
  email: "la.davys.farms@gmail.com",
  payments: ["Cash", "POS", "Bank Transfer"] as const,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1+Ifa+Atai+Big+Junction+Uyo+Akwa+Ibom+State+Nigeria",
};

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  tag: string;
  image: string;
  alt: string;
  whatsappMessage: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "fresh-eggs",
    name: "Fresh Eggs",
    description:
      "Clean, farm-fresh table eggs packed carefully in crates for homes, bakeries, and food vendors.",
    tag: "Retail & Bulk",
    image: "/images/prod-eggs.svg",
    alt: "Fresh brown eggs packed in clean farm crates (sample image)",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Fresh Eggs.",
  },
  {
    id: "day-old-chicks",
    name: "Day-Old Chicks",
    description:
      "Healthy, active day-old chicks ready for brooding on small and commercial poultry farms.",
    tag: "Retail & Bulk",
    image: "/images/prod-chicks.svg",
    alt: "Healthy day-old chicks in a warm brooder (sample image)",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Day-Old Chicks.",
  },
  {
    id: "live-birds",
    name: "Live Birds",
    description:
      "Well-fed broilers and layers raised on quality feed, available for households, events, and resellers.",
    tag: "Retail & Bulk",
    image: "/images/prod-birds.svg",
    alt: "Healthy live poultry birds on the farm (sample image)",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Live Birds.",
  },
  {
    id: "processed-chicken",
    name: "Processed Chicken",
    description:
      "Hygienically dressed and neatly packed chicken cuts ready for kitchens, caterers, and restaurants.",
    tag: "Retail & Bulk",
    image: "/images/prod-processed.svg",
    alt: "Cleanly dressed and packed processed chicken (sample image)",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Processed Chicken.",
  },
  {
    id: "livestock-feed",
    name: "Livestock Feed & Agro Products",
    description:
      "Nutritious poultry and livestock feed alongside selected agricultural food products for steady farm output.",
    tag: "Retail & Bulk",
    image: "/images/prod-feed.svg",
    alt: "Livestock feed bags and agricultural grains (sample image)",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Livestock Feed and Agricultural Food Products.",
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  radiusClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/prod-eggs.svg",
    alt: "Fresh brown eggs in trays (sample image)",
    caption: "Sample: Fresh egg crates ready for pickup in Uyo",
    radiusClass: "rounded-[40px]",
  },
  {
    id: "g2",
    src: "/images/hero-chicks.svg",
    alt: "Day-old chicks in brooder (sample image)",
    caption: "Sample: Day-old chicks for poultry farmers",
    radiusClass: "rounded-tl-[72px] rounded-tr-[28px] rounded-br-[72px] rounded-bl-[28px]",
  },
  {
    id: "g3",
    src: "/images/prod-birds.svg",
    alt: "Healthy live hens and broilers (sample image)",
    caption: "Sample: Live birds raised with care",
    radiusClass: "rounded-[32px]",
  },
  {
    id: "g4",
    src: "/images/prod-feed.svg",
    alt: "Livestock feed sacks and grains (sample image)",
    caption: "Sample: Livestock feed and agro food supply",
    radiusClass: "rounded-tl-[28px] rounded-tr-[72px] rounded-br-[28px] rounded-bl-[72px]",
  },
  {
    id: "g5",
    src: "/images/prod-processed.svg",
    alt: "Dressed and packed chicken (sample image)",
    caption: "Sample: Hygienic processed chicken packs",
    radiusClass: "rounded-[40px]",
  },
  {
    id: "g6",
    src: "/images/about-1.svg",
    alt: "Poultry house and feeders (sample image)",
    caption: "Sample: Clean farm environment",
    radiusClass: "rounded-tl-[64px] rounded-tr-[32px] rounded-br-[64px] rounded-bl-[32px]",
  },
  {
    id: "g7",
    src: "/images/about-2.svg",
    alt: "Egg sorting and packing (sample image)",
    caption: "Sample: Daily egg sorting",
    radiusClass: "rounded-[32px]",
  },
  {
    id: "g8",
    src: "/images/about-3.svg",
    alt: "Farm-direct harvest baskets (sample image)",
    caption: "Sample: Farm-direct agricultural products",
    radiusClass: "rounded-tl-[32px] rounded-tr-[64px] rounded-br-[32px] rounded-bl-[64px]",
  },
];
