"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SearchBox } from "@/components/molecules/SearchBox";
import { MAIN_NAV } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileNavOpen } from "@/store/slices/uiSlice";
import { useIsAuthenticated } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const isOpen = useAppSelector((state) => state.ui.isMobileNavOpen);
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const isAuthenticated = useIsAuthenticated();

  const close = () => dispatch(setMobileNavOpen(false));

  return (
    <Sheet open={isOpen} onOpenChange={(open) => dispatch(setMobileNavOpen(open))}>
      <SheetContent side="left" className="flex w-full flex-col sm:max-w-xs">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <div className="px-4">
          <SearchBox className="mb-4" />
          <nav className="flex flex-col gap-1">
            {MAIN_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
                  pathname === link.href ? "bg-accent text-primary" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-1 border-t border-border pt-4">
            {isAuthenticated ? (
              <Link
                href={ROUTES.account}
                onClick={close}
                className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent"
              >
                My Account
              </Link>
            ) : (
              <>
                <Link
                  href={ROUTES.login}
                  onClick={close}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent"
                >
                  Sign In
                </Link>
                <Link
                  href={ROUTES.register}
                  onClick={close}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent"
                >
                  Create Account
                </Link>
              </>
            )}
            <Link
              href={ROUTES.wishlist}
              onClick={close}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent"
            >
              Wishlist
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
