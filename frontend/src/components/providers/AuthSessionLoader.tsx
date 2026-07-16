"use client";

import { useCurrentUser } from "@/hooks/useAuth";

export function AuthSessionLoader() {
  useCurrentUser();
  return null;
}
