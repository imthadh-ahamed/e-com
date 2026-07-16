export const ROUTES = {
  home: "/",
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  categories: "/categories",
  category: (slug: string) => `/categories/${slug}`,
  brands: "/brands",
  brand: (slug: string) => `/brands/${slug}`,
  offers: "/offers",
  search: "/search",
  cart: "/cart",
  checkout: "/checkout",
  wishlist: "/wishlist",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  terms: "/terms",
  privacy: "/privacy",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  verifyEmail: "/verify-email",
  verifyOtp: "/verify-otp",
  account: "/account",
  orders: "/account/orders",
} as const;

export const PROTECTED_ROUTES = [ROUTES.checkout, ROUTES.account, ROUTES.orders];

export const AUTH_ROUTES = [
  ROUTES.login,
  ROUTES.register,
  ROUTES.forgotPassword,
  ROUTES.resetPassword,
  ROUTES.verifyEmail,
  ROUTES.verifyOtp,
];
