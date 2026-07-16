import type { Metadata } from "next";
import { VerifyOtpForm } from "@/features/auth/components/VerifyOtpForm";

export const metadata: Metadata = {
  title: "Verify OTP",
  robots: { index: false, follow: false },
};

export default function VerifyOtpPage() {
  return <VerifyOtpForm />;
}
