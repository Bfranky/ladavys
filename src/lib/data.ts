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
    image: "/images/prod-eggs.jpg",
    alt: "Fresh brown eggs packed in clean farm crates",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Fresh Eggs.",
  },
  {
    id: "day-old-chicks",
    name: "Day-Old Chicks",
    description:
      "Healthy, active day-old chicks ready for brooding on small and commercial poultry farms.",
    tag: "Retail & Bulk",
    image: "/images/prod-chicks.jpg",
    alt: "Healthy yellow day-old chicks in a warm brooder",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Day-Old Chicks.",
  },
  {
    id: "live-birds",
    name: "Live Birds",
    description:
      "Well-fed broilers and layers raised on quality feed, available for households, events, and resellers.",
    tag: "Retail & Bulk",
    image: "/images/prod-birds.jpg",
    alt: "Healthy live broiler poultry birds on the farm",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Live Birds.",
  },
  {
    id: "processed-chicken",
    name: "Processed Chicken",
    description:
      "Hygienically dressed and neatly packed chicken cuts ready for kitchens, caterers, and restaurants.",
    tag: "Retail & Bulk",
    image: "/images/prod-processed.jpg",
    alt: "Cleanly dressed and packed fresh chicken cuts",
    whatsappMessage:
      "Hello La Davys Venture, I want to enquire about Processed Chicken.",
  },
  {
    id: "livestock-feed",
    name: "Livestock Feed & Agro Products",
    description:
      "Nutritious poultry and livestock feed alongside selected agricultural food products for steady farm output.",
    tag: "Retail & Bulk",
    image: "/images/about-3.jpg",
    alt: "Nutritious pelleted livestock feed and farm sacks",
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
    src: "/images/prod-eggs.jpg",
    alt: "Fresh brown eggs packed in cartons",
    caption: "Fresh egg crates ready for pickup in Uyo",
    radiusClass: "rounded-[40px]",
  },
  {
    id: "g2",
    src: "/images/prod-chicks.jpg",
    alt: "Fluffy yellow day-old chicks in warm brooder",
    caption: "Day-old chicks for poultry farmers",
    radiusClass: "rounded-tl-[72px] rounded-tr-[28px] rounded-br-[72px] rounded-bl-[28px]",
  },
  {
    id: "g3",
    src: "/images/prod-birds.jpg",
    alt: "Healthy live broilers in poultry pen",
    caption: "Live broilers raised with care",
    radiusClass: "rounded-[32px]",
  },
  {
    id: "g4",
    src: "/images/prod-feed.jpg",
    alt: "Golden maize grains for poultry and livestock feed",
    caption: "Quality maize & livestock feed supply",
    radiusClass: "rounded-tl-[28px] rounded-tr-[72px] rounded-br-[28px] rounded-bl-[72px]",
  },
  {
    id: "g5",
    src: "/images/prod-processed.jpg",
    alt: "Hygienically dressed fresh chicken cuts",
    caption: "Hygienic processed chicken packs",
    radiusClass: "rounded-[40px]",
  },
  {
    id: "g6",
    src: "/images/about-1.jpg",
    alt: "Clean commercial poultry laying house",
    caption: "Clean, well-managed poultry house",
    radiusClass: "rounded-tl-[64px] rounded-tr-[32px] rounded-br-[64px] rounded-bl-[32px]",
  },
  {
    id: "g7",
    src: "/images/about-2.jpg",
    alt: "Freshly gathered farm eggs in woven basket",
    caption: "Daily farm egg collection",
    radiusClass: "rounded-[32px]",
  },
  {
    id: "g8",
    src: "/images/hero-farm.jpg",
    alt: "Healthy layers and broilers on the farm",
    caption: "Healthy farm-direct stock in Uyo",
    radiusClass: "rounded-tl-[32px] rounded-tr-[64px] rounded-br-[32px] rounded-bl-[64px]",
  },
];
