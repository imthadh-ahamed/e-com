export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FaqCategory {
  category: string;
  items: FaqEntry[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "Orders & Shipping",
    items: [
      {
        question: "How long does shipping take?",
        answer:
          "Standard shipping takes 5-7 business days, express shipping takes 2-3 business days, and overnight shipping arrives the next business day. Estimated delivery dates are shown at checkout.",
      },
      {
        question: "Do you offer free shipping?",
        answer:
          "Yes! Orders over $75 automatically qualify for free standard shipping. The discount is applied at checkout once your cart subtotal meets the threshold.",
      },
      {
        question: "Can I track my order?",
        answer:
          "Once your order ships, you'll receive a confirmation email with a tracking number. You can also view your order status anytime from your account's Order History page.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    items: [
      {
        question: "What is your return policy?",
        answer:
          "We offer a 30-day return window on most items from the date of delivery. Items must be unused, in their original packaging, and accompanied by proof of purchase.",
      },
      {
        question: "How do I start a return?",
        answer:
          "Sign in to your account, navigate to Order History, and select \"Start a Return\" next to the relevant order. You'll receive a prepaid shipping label via email.",
      },
      {
        question: "When will I receive my refund?",
        answer:
          "Refunds are processed within 3-5 business days after we receive and inspect the returned item. Funds typically appear on your original payment method within 5-10 business days.",
      },
    ],
  },
  {
    category: "Payments & Promotions",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit and debit cards, PayPal, Apple Pay, and cash on delivery in select regions.",
      },
      {
        question: "Can I use multiple coupon codes on one order?",
        answer:
          "Only one coupon code can be applied per order, but coupons can be combined with gift card balances.",
      },
    ],
  },
  {
    category: "Account & Security",
    items: [
      {
        question: "How do I reset my password?",
        answer:
          "Click \"Forgot password\" on the sign-in page and enter your email address. We'll send you a secure link to create a new password.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Yes. All transactions are encrypted end-to-end and we never store your full card number on our servers.",
      },
    ],
  },
];
