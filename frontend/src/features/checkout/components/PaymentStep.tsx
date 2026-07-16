"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, Wallet, Smartphone, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import { cardDetailsSchema, type CardDetailsFormValues } from "@/features/checkout/schemas/payment.schema";
import { cn } from "@/lib/utils";
import type { PaymentMethodType } from "@/types/checkout";

const PAYMENT_OPTIONS: { value: PaymentMethodType; label: string; icon: typeof CreditCard }[] = [
  { value: "credit_card", label: "Credit / Debit Card", icon: CreditCard },
  { value: "paypal", label: "PayPal", icon: Wallet },
  { value: "apple_pay", label: "Apple Pay", icon: Smartphone },
  { value: "cash_on_delivery", label: "Cash on Delivery", icon: Banknote },
];

interface PaymentStepProps {
  paymentMethod: PaymentMethodType;
  onSelectMethod: (method: PaymentMethodType) => void;
  onContinue: () => void;
}

export function PaymentStep({ paymentMethod, onSelectMethod, onContinue }: PaymentStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CardDetailsFormValues>({
    resolver: zodResolver(cardDetailsSchema),
    defaultValues: { cardholderName: "", cardNumber: "", expiryMonth: "", expiryYear: "", cvc: "" },
  });

  const submit = () => onContinue();

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-2">
        {PAYMENT_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = paymentMethod === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelectMethod(option.value)}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors",
                isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              )}
            >
              <Icon className="size-5 text-muted-foreground" />
              <span className="font-medium text-foreground">{option.label}</span>
            </button>
          );
        })}
      </div>

      {paymentMethod === "credit_card" && (
        <form onSubmit={handleSubmit(submit)}>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.cardholderName)}>
              <FieldLabel htmlFor="cardholderName">Cardholder Name</FieldLabel>
              <Input id="cardholderName" {...register("cardholderName")} />
              <FieldError errors={[errors.cardholderName]} />
            </Field>
            <Field data-invalid={Boolean(errors.cardNumber)}>
              <FieldLabel htmlFor="cardNumber">Card Number</FieldLabel>
              <Input id="cardNumber" inputMode="numeric" placeholder="4242 4242 4242 4242" {...register("cardNumber")} />
              <FieldError errors={[errors.cardNumber]} />
            </Field>
            <div className="grid grid-cols-3 gap-4">
              <Field data-invalid={Boolean(errors.expiryMonth)}>
                <FieldLabel htmlFor="expiryMonth">MM</FieldLabel>
                <Input id="expiryMonth" placeholder="MM" {...register("expiryMonth")} />
                <FieldError errors={[errors.expiryMonth]} />
              </Field>
              <Field data-invalid={Boolean(errors.expiryYear)}>
                <FieldLabel htmlFor="expiryYear">YY</FieldLabel>
                <Input id="expiryYear" placeholder="YY" {...register("expiryYear")} />
                <FieldError errors={[errors.expiryYear]} />
              </Field>
              <Field data-invalid={Boolean(errors.cvc)}>
                <FieldLabel htmlFor="cvc">CVC</FieldLabel>
                <Input id="cvc" {...register("cvc")} />
                <FieldError errors={[errors.cvc]} />
              </Field>
            </div>
          </FieldGroup>
          <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
            Continue to Review
          </Button>
        </form>
      )}

      {paymentMethod !== "credit_card" && (
        <Button size="lg" className="w-full sm:w-auto" onClick={onContinue}>
          Continue to Review
        </Button>
      )}
    </div>
  );
}
