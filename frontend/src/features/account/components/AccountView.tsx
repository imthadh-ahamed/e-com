"use client";

import Link from "next/link";
import { LogOut, PackageSearch, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddressCard } from "@/components/molecules/AddressCard";
import { EmptyState } from "@/components/molecules/EmptyState";
import { useAuthUser, useLogout } from "@/hooks/useAuth";
import { ROUTES } from "@/constants/routes";

export function AccountView() {
  const user = useAuthUser();
  const logout = useLogout();

  if (!user) {
    return <div className="container-page section-y text-center text-muted-foreground">Loading account...</div>;
  }

  return (
    <div className="container-page section-y">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
            <UserIcon className="size-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => logout.mutate()}>
          <LogOut className="size-4" /> Sign Out
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Saved Addresses</h2>
          </div>
          {user.addresses.length ? (
            <div className="flex flex-col gap-3">
              {user.addresses.map((address) => (
                <AddressCard key={address.id} address={address} />
              ))}
            </div>
          ) : (
            <EmptyState title="No saved addresses" description="Add an address during checkout to save it here." />
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
            <Link href={ROUTES.orders} className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <EmptyState
            icon={PackageSearch}
            title="No orders yet"
            description="Your order history will appear here once you place your first order."
            action={
              <Button asChild size="sm">
                <Link href={ROUTES.products}>Start Shopping</Link>
              </Button>
            }
          />
        </div>
      </div>
    </div>
  );
}
