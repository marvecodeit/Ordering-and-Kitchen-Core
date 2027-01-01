import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { MenuItem } from "../../types/menu";
import { Button } from "../Button";
import { MenuItemCard } from "./MenuItemCard";

interface MenuGridProps {
  items: readonly MenuItem[];
  happyHourActive?: boolean;
  onAdd: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
  onResetFilters: () => void;
}

export function MenuGrid({
  items,
  happyHourActive = false,
  onAdd,
  onCustomize,
  onResetFilters,
}: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div
        className="
          flex min-h-56 flex-col items-center
          justify-center gap-3 rounded-md
          border border-dashed border-line/40
          p-6 text-center
        "
      >
        <MagnifyingGlassIcon
          size={20}
          className="text-ink-soft"
          aria-hidden="true"
        />

        <h3 className="font-playfair text-xl text-ink">No menu items found</h3>

        <p className="text-sm text-ink-soft">
          Try another item name, code or category.
        </p>

        <Button
          variant="quiet"
          size="sm"
          fullWidth={false}
          onClick={onResetFilters}
        >
          Clear filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          happyHourActive={happyHourActive}
          onAdd={onAdd}
          onCustomize={onCustomize}
        />
      ))}
    </div>
  );
}
