import { z } from "zod";

export const cardDetailsSchema = z.object({
  cardholderName: z.string().min(1, "Cardholder name is required"),
  cardNumber: z
    .string()
    .min(1, "Card number is required")
    .regex(/^\d{13,19}$/, "Enter a valid card number"),
  expiryMonth: z.string().min(1, "Required").regex(/^(0[1-9]|1[0-2])$/, "MM"),
  expiryYear: z.string().min(1, "Required").regex(/^\d{2}$/, "YY"),
  cvc: z.string().min(3, "Invalid CVC").max(4, "Invalid CVC"),
});

export type CardDetailsFormValues = z.infer<typeof cardDetailsSchema>;
