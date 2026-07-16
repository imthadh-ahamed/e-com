"use client";

import { StoreProvider } from "./StoreProvider";
import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";
import { AuthSessionLoader } from "./AuthSessionLoader";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <StoreProvider>
        <QueryProvider>
          <TooltipProvider delayDuration={200}>
            <AuthSessionLoader />
            {children}
            <Toaster position="bottom-right" richColors closeButton />
          </TooltipProvider>
        </QueryProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
