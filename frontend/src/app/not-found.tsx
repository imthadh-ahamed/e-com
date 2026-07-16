import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4 text-center">
      <Link href={ROUTES.home} className="mb-10 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
          H
        </span>
        <span className="text-lg font-semibold tracking-tight text-foreground">
          {SITE_CONFIG.name}
        </span>
      </Link>
      <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
        <Compass className="size-8 text-primary" />
      </div>
      <p className="mt-6 text-sm font-semibold tracking-widest text-primary uppercase">404 Error</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get
        you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href={ROUTES.home}>
            <Home className="size-4" /> Back to Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={ROUTES.search}>
            <Search className="size-4" /> Search Products
          </Link>
        </Button>
      </div>
    </div>
  );
}
