"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { otpSchema, type OtpFormValues } from "@/features/auth/schemas/otp.schema";
import { useSendOtp, useVerifyOtp } from "@/hooks/useAuth";

export function VerifyOtpForm() {
  const sendOtp = useSendOtp();
  const verifyOtp = useVerifyOtp();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Enter verification code</CardTitle>
        <CardDescription>
          We sent a 6-digit code to your email or phone.
          <br />
          <span className="text-xs">Demo code: 123456</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit((values) => verifyOtp.mutate(values.code))}
          className="flex flex-col items-center gap-4"
        >
          <Controller
            control={control}
            name="code"
            render={({ field }) => (
              <InputOTP maxLength={6} value={field.value} onChange={field.onChange}>
                <InputOTPGroup>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <InputOTPSlot key={i} index={i} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            )}
          />
          {errors.code && <p className="text-sm text-destructive">{errors.code.message}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={verifyOtp.isPending}>
            {verifyOtp.isPending ? "Verifying..." : "Verify Code"}
          </Button>
        </form>
        <button
          type="button"
          onClick={() => sendOtp.mutate("your account")}
          className="mt-4 w-full text-center text-sm text-primary hover:underline"
        >
          Resend code
        </button>
      </CardContent>
    </Card>
  );
}
