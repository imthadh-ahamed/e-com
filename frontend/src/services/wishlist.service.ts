import { mockLatency } from "@/lib/sleep";

export async function createShareableWishlistLink(wishlistId: string): Promise<string> {
  await mockLatency(200, 450);
  return `${window.location.origin}/wishlist/shared/${wishlistId}`;
}
