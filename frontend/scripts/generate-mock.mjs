// One-off generator: produces static JSON fixtures under src/mock/data.
// Re-run with `node scripts/generate-mock.mjs` after editing the category/brand
// seed lists below. Output is deterministic (fixed faker seed).
import { faker } from "@faker-js/faker";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

faker.seed(8842);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "../src/mock/data");
mkdirSync(OUT_DIR, { recursive: true });

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function picsum(seed, w, h) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}

function monogramLogo(name, color) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" rx="24" fill="${color}"/><text x="50%" y="54%" font-family="Arial, sans-serif" font-size="72" fill="#fff" text-anchor="middle" dominant-baseline="middle" font-weight="600">${initials}</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const CATEGORY_SEED = [
  { name: "Electronics", desc: "Phones, laptops, audio, and smart devices." },
  { name: "Fashion", desc: "Apparel, footwear, and accessories for every season." },
  { name: "Home & Living", desc: "Furniture, decor, and everyday essentials." },
  { name: "Beauty & Personal Care", desc: "Skincare, haircare, and grooming." },
  { name: "Sports & Outdoors", desc: "Gear for training, hiking, and recreation." },
  { name: "Books & Stationery", desc: "Fiction, non-fiction, journals, and office supplies." },
  { name: "Toys & Games", desc: "Games and toys for every age group." },
  { name: "Automotive", desc: "Accessories and tools for your vehicle." },
  { name: "Health & Wellness", desc: "Supplements, fitness, and self-care." },
  { name: "Kitchen & Dining", desc: "Cookware, appliances, and tableware." },
];

const BRAND_SEED = [
  { name: "Nordholt", color: "#2563eb" },
  { name: "Voltrix", color: "#7c3aed" },
  { name: "Aeroline", color: "#0891b2" },
  { name: "Crestline", color: "#059669" },
  { name: "Marrow Home", color: "#b45309" },
  { name: "Pulseworks", color: "#dc2626" },
  { name: "Solace", color: "#db2777" },
  { name: "Anvil Gear", color: "#4b5563" },
  { name: "Wildwood Co.", color: "#65a30d" },
  { name: "Lumen & Co.", color: "#ca8a04" },
  { name: "Stratus", color: "#0284c7" },
  { name: "Fernway", color: "#16a34a" },
  { name: "Ridgeback", color: "#78350f" },
  { name: "Halcyon", color: "#9333ea" },
];

const categories = CATEGORY_SEED.map((c, i) => ({
  id: `cat_${i + 1}`,
  name: c.name,
  slug: slugify(c.name),
  imageUrl: picsum(`category-${slugify(c.name)}`, 640, 420),
  description: c.desc,
  parentId: null,
  productCount: 0,
  isFeatured: i < 6,
}));

const brands = BRAND_SEED.map((b, i) => ({
  id: `brand_${i + 1}`,
  name: b.name,
  slug: slugify(b.name),
  logoUrl: monogramLogo(b.name, b.color),
  description: faker.company.catchPhrase(),
  productCount: 0,
  isFeatured: i < 8,
}));

const COLOR_OPTIONS = [
  { label: "Midnight Black", hex: "#111827" },
  { label: "Cloud White", hex: "#f9fafb" },
  { label: "Ocean Blue", hex: "#1d4ed8" },
  { label: "Sage Green", hex: "#4d7c0f" },
  { label: "Sandstone", hex: "#b45309" },
  { label: "Rose", hex: "#be185d" },
];
const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];

const PRODUCT_TEMPLATES = [
  { name: "Wireless Noise-Cancelling Headphones", cat: "Electronics", hasSize: false },
  { name: "Mechanical Keyboard", cat: "Electronics", hasSize: false },
  { name: "4K Ultra HD Smart TV 55\"", cat: "Electronics", hasSize: false },
  { name: "Fitness Tracker Watch", cat: "Electronics", hasSize: false },
  { name: "Portable Bluetooth Speaker", cat: "Electronics", hasSize: false },
  { name: "USB-C Docking Station", cat: "Electronics", hasSize: false },
  { name: "Mirrorless Digital Camera", cat: "Electronics", hasSize: false },
  { name: "Gaming Laptop 16\"", cat: "Electronics", hasSize: false },
  { name: "Classic Fit Denim Jacket", cat: "Fashion", hasSize: true },
  { name: "Merino Wool Sweater", cat: "Fashion", hasSize: true },
  { name: "Everyday Sneakers", cat: "Fashion", hasSize: true },
  { name: "Tailored Chino Trousers", cat: "Fashion", hasSize: true },
  { name: "Lightweight Rain Jacket", cat: "Fashion", hasSize: true },
  { name: "Leather Crossbody Bag", cat: "Fashion", hasSize: false },
  { name: "Cotton Oxford Shirt", cat: "Fashion", hasSize: true },
  { name: "Ergonomic Office Chair", cat: "Home & Living", hasSize: false },
  { name: "Oak Coffee Table", cat: "Home & Living", hasSize: false },
  { name: "Linen Throw Pillow Set", cat: "Home & Living", hasSize: false },
  { name: "Aromatherapy Diffuser", cat: "Home & Living", hasSize: false },
  { name: "Blackout Curtain Panels", cat: "Home & Living", hasSize: false },
  { name: "Modular Bookshelf", cat: "Home & Living", hasSize: false },
  { name: "Hydrating Face Serum", cat: "Beauty & Personal Care", hasSize: false },
  { name: "Vitamin C Brightening Cream", cat: "Beauty & Personal Care", hasSize: false },
  { name: "Ceramic Hair Straightener", cat: "Beauty & Personal Care", hasSize: false },
  { name: "Natural Bristle Body Brush", cat: "Beauty & Personal Care", hasSize: false },
  { name: "Trail Running Shoes", cat: "Sports & Outdoors", hasSize: true },
  { name: "Insulated Camping Tent", cat: "Sports & Outdoors", hasSize: false },
  { name: "Adjustable Dumbbell Set", cat: "Sports & Outdoors", hasSize: false },
  { name: "Yoga Mat Pro", cat: "Sports & Outdoors", hasSize: false },
  { name: "Carbon Fiber Bike Helmet", cat: "Sports & Outdoors", hasSize: true },
  { name: "Hardcover Bestseller Novel", cat: "Books & Stationery", hasSize: false },
  { name: "Leather Bound Journal", cat: "Books & Stationery", hasSize: false },
  { name: "Fountain Pen Set", cat: "Books & Stationery", hasSize: false },
  { name: "Strategy Board Game", cat: "Toys & Games", hasSize: false },
  { name: "Building Blocks Set 500pc", cat: "Toys & Games", hasSize: false },
  { name: "Remote Control Racer", cat: "Toys & Games", hasSize: false },
  { name: "Microfiber Car Wash Kit", cat: "Automotive", hasSize: false },
  { name: "Dash Cam 1080p", cat: "Automotive", hasSize: false },
  { name: "Whey Protein Powder", cat: "Health & Wellness", hasSize: false },
  { name: "Digital Kitchen Scale", cat: "Kitchen & Dining", hasSize: false },
  { name: "Stainless Steel Cookware Set", cat: "Kitchen & Dining", hasSize: false },
  { name: "Pour-Over Coffee Maker", cat: "Kitchen & Dining", hasSize: false },
  { name: "Chef's Knife 8\"", cat: "Kitchen & Dining", hasSize: false },
];

const products = [];
const reviews = [];

PRODUCT_TEMPLATES.forEach((tpl, index) => {
  const category = categories.find((c) => c.name === tpl.cat);
  const brand = faker.helpers.arrayElement(brands);
  const id = `prod_${index + 1}`;
  const slug = slugify(`${tpl.name}-${brand.name}`);
  const basePrice = faker.number.float({ min: 19.99, max: 899.99, fractionDigits: 2 });
  const onSale = faker.datatype.boolean({ probability: 0.4 });
  const compareAt = onSale ? Number((basePrice * faker.number.float({ min: 1.15, max: 1.6 })).toFixed(2)) : undefined;
  const ratingAvg = faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 });
  const ratingCount = faker.number.int({ min: 8, max: 480 });

  const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let remaining = ratingCount;
  [5, 4, 3, 2, 1].forEach((star, i) => {
    if (i === 4) {
      dist[star] = remaining;
    } else {
      const weight = star >= 4 ? 0.35 : star === 3 ? 0.15 : 0.08;
      const count = Math.round(ratingCount * weight * faker.number.float({ min: 0.7, max: 1.3 }));
      dist[star] = Math.min(count, remaining);
      remaining -= dist[star];
    }
  });

  const images = Array.from({ length: 4 }).map((_, i) => ({
    id: `${id}_img_${i + 1}`,
    url: picsum(`${slug}-${i}`, 1000, 1000),
    alt: `${tpl.name} view ${i + 1}`,
  }));

  const variants = [];
  variants.push({
    id: `${id}_var_color`,
    name: "color",
    label: "Color",
    options: faker.helpers.arrayElements(COLOR_OPTIONS, { min: 2, max: 4 }).map((c, i) => ({
      id: `${id}_color_${i}`,
      label: c.label,
      value: c.label,
      hexColor: c.hex,
      inStock: faker.datatype.boolean({ probability: 0.85 }),
    })),
  });
  if (tpl.hasSize) {
    variants.push({
      id: `${id}_var_size`,
      name: "size",
      label: "Size",
      options: faker.helpers
        .arrayElements(SIZE_OPTIONS, { min: 4, max: 6 })
        .map((s, i) => ({
          id: `${id}_size_${i}`,
          label: s,
          value: s,
          inStock: faker.datatype.boolean({ probability: 0.8 }),
        })),
    });
  }

  const specifications = [
    {
      group: "General",
      items: [
        { label: "Brand", value: brand.name },
        { label: "SKU", value: faker.string.alphanumeric({ length: 8, casing: "upper" }) },
        { label: "Weight", value: `${faker.number.float({ min: 0.2, max: 8, fractionDigits: 2 })} kg` },
        { label: "Warranty", value: faker.helpers.arrayElement(["1 Year", "2 Years", "6 Months", "Lifetime"]) },
      ],
    },
    {
      group: "Materials & Care",
      items: [
        { label: "Material", value: faker.commerce.productMaterial() },
        { label: "Care Instructions", value: "See product label for details" },
      ],
    },
  ];

  const stockCount = faker.number.int({ min: 0, max: 250 });
  const availability =
    stockCount === 0
      ? "out_of_stock"
      : stockCount < 10
        ? "low_stock"
        : faker.datatype.boolean({ probability: 0.05 })
          ? "preorder"
          : "in_stock";

  products.push({
    id,
    slug,
    name: tpl.name,
    brandId: brand.id,
    brandName: brand.name,
    brandSlug: brand.slug,
    categoryId: category.id,
    categoryName: category.name,
    categorySlug: category.slug,
    shortDescription: `${faker.helpers.arrayElement(["Thoughtfully designed", "Engineered for everyday use", "Crafted for lasting performance", "Built with premium materials", "Designed for comfort and durability"])} ${tpl.name.toLowerCase()} from ${brand.name}.`,
    description: faker.lorem.paragraphs(3, "\n\n"),
    images,
    price: {
      currency: "USD",
      amount: basePrice,
      compareAtAmount: compareAt,
      discountPercent: compareAt ? Math.round(((compareAt - basePrice) / compareAt) * 100) : undefined,
    },
    rating: { average: ratingAvg, totalCount: ratingCount, distribution: dist },
    availability,
    stockCount,
    sku: faker.string.alphanumeric({ length: 10, casing: "upper" }),
    tags: faker.helpers.arrayElements(
      ["new", "popular", "eco-friendly", "premium", "limited", "bestseller"],
      { min: 1, max: 3 }
    ),
    variants,
    specifications,
    isFeatured: faker.datatype.boolean({ probability: 0.3 }),
    isNewArrival: faker.datatype.boolean({ probability: 0.25 }),
    isBestSeller: faker.datatype.boolean({ probability: 0.25 }),
    isTrending: faker.datatype.boolean({ probability: 0.25 }),
    isFlashDeal: onSale && faker.datatype.boolean({ probability: 0.5 }),
    flashDealEndsAt: onSale
      ? faker.date.soon({ days: 3 }).toISOString()
      : undefined,
    relatedProductIds: [],
    frequentlyBoughtWithIds: [],
    createdAt: faker.date.past({ years: 1 }).toISOString(),
  });

  const reviewCount = faker.number.int({ min: 2, max: 6 });
  for (let r = 0; r < reviewCount; r++) {
    reviews.push({
      id: `${id}_review_${r + 1}`,
      productId: id,
      userId: `user_${faker.number.int({ min: 1, max: 8 })}`,
      userName: faker.person.fullName(),
      userAvatarUrl: picsum(`avatar-${id}-${r}`, 100, 100),
      rating: faker.number.int({ min: 3, max: 5 }),
      title: faker.lorem.sentence({ min: 3, max: 7 }),
      comment: faker.lorem.paragraph(),
      isVerifiedPurchase: faker.datatype.boolean({ probability: 0.8 }),
      helpfulCount: faker.number.int({ min: 0, max: 120 }),
      createdAt: faker.date.past({ years: 1 }).toISOString(),
    });
  }
});

// Backfill related / frequently-bought-together within same category.
products.forEach((p) => {
  const sameCategory = products.filter((x) => x.categoryId === p.categoryId && x.id !== p.id);
  p.relatedProductIds = faker.helpers.arrayElements(sameCategory, { min: 2, max: 4 }).map((x) => x.id);
  p.frequentlyBoughtWithIds = faker.helpers
    .arrayElements(sameCategory, { min: 1, max: 2 })
    .map((x) => x.id);
});

categories.forEach((c) => {
  c.productCount = products.filter((p) => p.categoryId === c.id).length;
});
brands.forEach((b) => {
  b.productCount = products.filter((p) => p.brandId === b.id).length;
});

const users = Array.from({ length: 8 }).map((_, i) => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    id: `user_${i + 1}`,
    firstName,
    lastName,
    email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    avatarUrl: picsum(`user-${i + 1}`, 200, 200),
    role: i === 0 ? "admin" : "customer",
    isEmailVerified: faker.datatype.boolean({ probability: 0.9 }),
    addresses: [
      {
        id: `addr_${i + 1}_1`,
        fullName: `${firstName} ${lastName}`,
        phone: faker.phone.number({ style: "national" }),
        line1: faker.location.streetAddress(),
        line2: faker.datatype.boolean() ? faker.location.secondaryAddress() : undefined,
        city: faker.location.city(),
        state: faker.location.state({ abbreviated: true }),
        postalCode: faker.location.zipCode(),
        country: "United States",
        isDefault: true,
        type: "shipping",
      },
    ],
    createdAt: faker.date.past({ years: 2 }).toISOString(),
  };
});

const testimonials = Array.from({ length: 6 }).map((_, i) => ({
  id: `testimonial_${i + 1}`,
  customerName: faker.person.fullName(),
  customerAvatarUrl: picsum(`testimonial-${i + 1}`, 120, 120),
  rating: faker.number.int({ min: 4, max: 5 }),
  comment: faker.lorem.sentences({ min: 2, max: 3 }),
  location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
}));

const offers = categories.slice(0, 6).map((c, i) => ({
  id: `offer_${i + 1}`,
  title: `${faker.number.int({ min: 15, max: 50 })}% off ${c.name}`,
  description: `Save big across our ${c.name.toLowerCase()} collection for a limited time.`,
  imageUrl: picsum(`offer-${c.slug}`, 800, 500),
  discountPercent: faker.number.int({ min: 15, max: 50 }),
  code: faker.string.alpha({ length: 6, casing: "upper" }),
  categoryId: c.id,
  endsAt: faker.date.soon({ days: 14 }).toISOString(),
}));

writeFileSync(path.join(OUT_DIR, "categories.json"), JSON.stringify(categories, null, 2));
writeFileSync(path.join(OUT_DIR, "brands.json"), JSON.stringify(brands, null, 2));
writeFileSync(path.join(OUT_DIR, "products.json"), JSON.stringify(products, null, 2));
writeFileSync(path.join(OUT_DIR, "reviews.json"), JSON.stringify(reviews, null, 2));
writeFileSync(path.join(OUT_DIR, "users.json"), JSON.stringify(users, null, 2));
writeFileSync(path.join(OUT_DIR, "testimonials.json"), JSON.stringify(testimonials, null, 2));
writeFileSync(path.join(OUT_DIR, "offers.json"), JSON.stringify(offers, null, 2));

console.log(`Generated ${products.length} products, ${reviews.length} reviews, ${categories.length} categories, ${brands.length} brands, ${users.length} users.`);
