import { PlusIcon } from "@phosphor-icons/react";
import { MenuItem } from "../../types/menu";
import { Badge } from "../Badge";
import { Button } from "../Button";

interface MenuItemCardProps {
  item: MenuItem;
  happyHourActive?: boolean;
  onAdd: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

export function MenuItemCard({
  item,
  happyHourActive = false,
  onAdd,
  onCustomize,
}: MenuItemCardProps) {
  const hasVariants = item.variants.length > 0;

  const startingPrice = hasVariants
    ? Math.min(...item.variants.map((variant) => variant.price))
    : null;

  const variantNames = item.variants.map((variant) => variant.name).join(" · ");

  const canCustomize =
    item.variants.length > 1 || (item.modifierGroups?.length ?? 0) > 0;

  const canOrder = item.available && hasVariants;

  const showHappyHour = happyHourActive && item.happyHourEligible;

  return (
    <article
      className={`
        flex min-w-0 flex-col gap-3
        rounded-md border border-line/20
        bg-cream-50 p-3 md:p-4
        ${!canOrder ? "opacity-60" : ""}
      `}
    >
      {/* Product code and status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-widest text-ink-soft">
          {item.code}
        </span>

        {!canOrder ? (
          <Badge variant="danger">Unavailable</Badge>
        ) : showHappyHour ? (
          <Badge variant="default">HH −20%</Badge>
        ) : null}
      </div>

      {/* Product information */}
      <div className="flex-1">
        <h3 className="font-playfair text-lg text-ink md:text-xl">
          {item.name}
        </h3>

        <p className="mt-1 text-xs text-ink-soft">
          {variantNames || "No sizes available"}
        </p>
      </div>

      {/* Product price */}
      <p className="text-sm font-semibold text-ink">
        {startingPrice !== null
          ? `From ₹${startingPrice.toLocaleString("en-IN")}`
          : "Price unavailable"}
      </p>

      {/* Product actions */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="quiet"
          size="sm"
          fullWidth={false}
          disabled={!canOrder || !canCustomize}
          onClick={() => onCustomize(item)}
          className="flex-1 border-plum-700/20"
        >
          Customise
        </Button>

        <Button
          variant="primary"
          size="sm"
          fullWidth={false}
          disabled={!canOrder}
          onClick={() => onAdd(item)}
        >
          <PlusIcon size={14} aria-hidden="true" />
          Add
        </Button>
      </div>
    </article>
  );
}
