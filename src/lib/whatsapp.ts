const NUMBER = "2347010576009";

export const PHONE_DISPLAY = "+234 701 057 6009";
export const PHONE_HREF = `tel:+${NUMBER}`;

export const waLink = (msg: string) =>
  `https://wa.me/${NUMBER}?text=${encodeURIComponent(msg)}`;
