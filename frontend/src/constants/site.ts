export const SITE_CONFIG = {
  name: "Huebox",
  description:
    "Huebox is a premium marketplace for curated electronics, fashion, and home goods.",
  url: "https://huebox.example.com",
  ogImage: "/og-image.png",
  currency: "USD",
  currencySymbol: "$",
  supportEmail: "support@huebox.example.com",
  social: {
    twitter: "https://twitter.com/huebox",
    instagram: "https://instagram.com/huebox",
    facebook: "https://facebook.com/huebox",
  },
} as const;

export const FREE_SHIPPING_THRESHOLD = 75;
export const TAX_RATE = 0.08;
