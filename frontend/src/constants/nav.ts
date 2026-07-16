import { ROUTES } from "./routes";

export interface NavLink {
  label: string;
  href: string;
}

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Products", href: ROUTES.products },
  { label: "Categories", href: ROUTES.categories },
  { label: "Brands", href: ROUTES.brands },
  { label: "Offers", href: ROUTES.offers },
  { label: "About", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];

export const FOOTER_NAV = {
  shop: [
    { label: "All Products", href: ROUTES.products },
    { label: "Categories", href: ROUTES.categories },
    { label: "Brands", href: ROUTES.brands },
    { label: "Offers", href: ROUTES.offers },
  ],
  company: [
    { label: "About Us", href: ROUTES.about },
    { label: "Contact", href: ROUTES.contact },
    { label: "FAQ", href: ROUTES.faq },
  ],
  legal: [
    { label: "Terms & Conditions", href: ROUTES.terms },
    { label: "Privacy Policy", href: ROUTES.privacy },
  ],
};
