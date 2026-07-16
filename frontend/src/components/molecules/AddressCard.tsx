import { MapPin, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Address } from "@/types";

interface AddressCardProps {
  address: Address;
  selected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function AddressCard({ address, selected, onSelect, onEdit, onDelete }: AddressCardProps) {
  return (
    <div
      role={onSelect ? "button" : undefined}
      onClick={onSelect}
      className={cn(
        "flex flex-col gap-2 rounded-xl border p-4 transition-colors",
        onSelect && "cursor-pointer hover:border-primary/50",
        selected ? "border-primary bg-primary/5" : "border-border"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-muted-foreground" />
          <p className="font-medium text-foreground">{address.fullName}</p>
        </div>
        {address.isDefault && <Badge variant="secondary">Default</Badge>}
      </div>
      <p className="text-sm text-muted-foreground">
        {address.line1}
        {address.line2 ? `, ${address.line2}` : ""}, {address.city}, {address.state}{" "}
        {address.postalCode}, {address.country}
      </p>
      <p className="text-sm text-muted-foreground">{address.phone}</p>
      {(onEdit || onDelete) && (
        <div className="mt-1 flex gap-2">
          {onEdit && (
            <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
              <Pencil className="size-3.5" /> Edit
            </Button>
          )}
          {onDelete && (
            <Button type="button" variant="ghost" size="sm" onClick={onDelete}>
              <Trash2 className="size-3.5" /> Remove
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
