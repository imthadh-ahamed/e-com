"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchBox } from "@/components/molecules/SearchBox";
import { ThemeToggle } from "@/components/molecules/ThemeToggle";
import { MobileNav } from "@/components/layouts/MobileNav";
import { CartDrawer } from "@/components/layouts/CartDrawer";
import { MAIN_NAV } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { useAppDispatch } from "@/store/hooks";
import { setMobileNavOpen, setCartDrawerOpen } from "@/store/slices/uiSlice";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useAuthUser, useIsAuthenticated, useLogout } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const isAuthenticated = useIsAuthenticated();
  const user = useAuthUser();
  const logout = useLogout();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-4">
        <button
          type="button"
          onClick={() => dispatch(setMobileNavOpen(true))}
          className="-ml-2 flex size-9 items-center justify-center rounded-lg hover:bg-accent lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>

        <Link href={ROUTES.home} className="flex shrink-0 items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
            H
          </span>
          <span className="hidden text-lg font-semibold tracking-tight text-foreground sm:inline">
            Huebox
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden max-w-md flex-1 md:block">
          <SearchBox />
        </div>

        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild className="md:hidden">
            <Link href={ROUTES.search} aria-label="Search">
              <Search className="size-4.5" />
            </Link>
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href={ROUTES.wishlist} aria-label="Wishlist">
              <Heart className="size-4.5" />
              {wishlistCount > 0 && (
                <Badge className="absolute -top-1 -right-1 size-4.5 justify-center rounded-full p-0 text-[10px]">
                  {wishlistCount}
                </Badge>
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => dispatch(setCartDrawerOpen(true))}
            aria-label="Cart"
          >
            <ShoppingBag className="size-4.5" />
            {itemCount > 0 && (
              <Badge className="absolute -top-1 -right-1 size-4.5 justify-center rounded-full p-0 text-[10px]">
                {itemCount}
              </Badge>
            )}
          </Button>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu">
                  <User className="size-4.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user?.firstName} {user?.lastName}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={ROUTES.account}>My Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={ROUTES.orders}>Order History</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => logout.mutate()}>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="ghost" size="icon" asChild>
              <Link href={ROUTES.login} aria-label="Sign in">
                <User className="size-4.5" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      <MobileNav />
      <CartDrawer />
    </header>
  );
}
