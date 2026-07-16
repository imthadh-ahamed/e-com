"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useVerifyEmailToken } from "@/hooks/useAuth";

export function VerifyEmailView() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const verifyEmail = useVerifyEmailToken();
  const [resent, setResent] = useState(false);

  useEffect(() => {
    if (token) verifyEmail.mutate(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <Card>
      <CardHeader className="items-center text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
          <MailCheck className="size-6 text-primary" />
        </div>
        <CardTitle className="mt-2 text-2xl">Verify your email</CardTitle>
        <CardDescription>
          {token
            ? verifyEmail.isPending
              ? "Verifying your email address..."
              : verifyEmail.isSuccess
                ? "Your email has been verified. You can now sign in."
                : "We couldn't verify this link. It may have expired."
            : "We've sent a verification link to your email address. Click the link to activate your account."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3">
        <Button
          variant="outline"
          onClick={() => setResent(true)}
          disabled={resent}
        >
          {resent ? "Verification email sent" : "Resend verification email"}
        </Button>
      </CardContent>
    </Card>
  );
}
