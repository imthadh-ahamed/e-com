import type { ProductSpecification } from "@/types";

export function SpecificationsTable({ specifications }: { specifications: ProductSpecification[] }) {
  return (
    <div className="flex flex-col gap-6">
      {specifications.map((group) => (
        <div key={group.group}>
          <h3 className="mb-3 font-semibold text-foreground">{group.group}</h3>
          <dl className="divide-y divide-border overflow-hidden rounded-lg border border-border">
            {group.items.map((item) => (
              <div key={item.label} className="grid grid-cols-2 gap-4 px-4 py-2.5 text-sm odd:bg-muted/40">
                <dt className="text-muted-foreground">{item.label}</dt>
                <dd className="font-medium text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
