import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="container-page flex h-20 items-center">
        <Link href={ROUTES.home} className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
            H
          </span>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            {SITE_CONFIG.name}
          </span>
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
