"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";

export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Card>
      <CardHeader className="items-center text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="size-6 text-destructive" />
        </div>
        <CardTitle className="mt-2 text-2xl">Something went wrong</CardTitle>
        <CardDescription>We couldn&apos;t complete this request. Please try again.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3">
        <Button onClick={reset}>
          <RotateCcw className="size-4" /> Try Again
        </Button>
        <Link href={ROUTES.home} className="text-sm text-muted-foreground hover:text-foreground">
          Back to Home
        </Link>
      </CardContent>
    </Card>
  );
}
