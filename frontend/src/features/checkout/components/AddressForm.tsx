"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import { addressSchema, type AddressFormValues } from "@/features/checkout/schemas/address.schema";
import type { Address } from "@/types/user";

interface AddressFormProps {
  defaultValues?: Partial<AddressFormValues>;
  onSubmit: (values: Address) => void;
  submitLabel?: string;
}

export function AddressForm({ defaultValues, onSubmit, submitLabel = "Continue" }: AddressFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
      ...defaultValues,
    },
  });

  const submit = (values: AddressFormValues) => {
    onSubmit({
      id: `addr_${Date.now()}`,
      isDefault: false,
      type: "shipping",
      ...values,
    });
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.fullName)}>
            <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
            <Input id="fullName" {...register("fullName")} />
            <FieldError errors={[errors.fullName]} />
          </Field>
          <Field data-invalid={Boolean(errors.phone)}>
            <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
            <Input id="phone" {...register("phone")} />
            <FieldError errors={[errors.phone]} />
          </Field>
        </div>
        <Field data-invalid={Boolean(errors.line1)}>
          <FieldLabel htmlFor="line1">Address Line 1</FieldLabel>
          <Input id="line1" {...register("line1")} />
          <FieldError errors={[errors.line1]} />
        </Field>
        <Field data-invalid={Boolean(errors.line2)}>
          <FieldLabel htmlFor="line2">Address Line 2 (optional)</FieldLabel>
          <Input id="line2" {...register("line2")} />
          <FieldError errors={[errors.line2]} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field data-invalid={Boolean(errors.city)}>
            <FieldLabel htmlFor="city">City</FieldLabel>
            <Input id="city" {...register("city")} />
            <FieldError errors={[errors.city]} />
          </Field>
          <Field data-invalid={Boolean(errors.state)}>
            <FieldLabel htmlFor="state">State</FieldLabel>
            <Input id="state" {...register("state")} />
            <FieldError errors={[errors.state]} />
          </Field>
          <Field data-invalid={Boolean(errors.postalCode)}>
            <FieldLabel htmlFor="postalCode">Postal Code</FieldLabel>
            <Input id="postalCode" {...register("postalCode")} />
            <FieldError errors={[errors.postalCode]} />
          </Field>
        </div>
        <Field data-invalid={Boolean(errors.country)}>
          <FieldLabel htmlFor="country">Country</FieldLabel>
          <Input id="country" {...register("country")} />
          <FieldError errors={[errors.country]} />
        </Field>
      </FieldGroup>
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}
