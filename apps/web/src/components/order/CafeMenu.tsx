import { useMenuFilter } from "../../hooks/useMenuFilter";
import { MENU_CATEGORIES } from "../../mocks/menu.mock";
import { MenuItem } from "../../types/menu";
import { CategoryFilter } from "./CategoryFilter";
import { MenuGrid } from "./MenuGrid";
import { MenuSearch } from "./MenuSearch";

interface CafeMenuProps {
  items: readonly MenuItem[];
  cafeName: string;
  cashierName: string;
  currentTime: string;
  happyHourActive?: boolean;
  onAdd: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

export function CafeMenu({
  items,
  cafeName,
  cashierName,
  currentTime,
  happyHourActive = false,
  onAdd,
  onCustomize,
}: CafeMenuProps) {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredMenu,
    availableCount,
    resetFilters,
  } = useMenuFilter(items);

  return (
    <section aria-labelledby="cafe-menu-heading" className="min-w-0 space-y-4">
      {/* Menu heading */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-widest text-ink-soft">
            Counter / {cafeName}
          </p>

          <h1
            id="cafe-menu-heading"
            className="mt-1 font-playfair text-3xl text-ink"
          >
            Cafe Menu
          </h1>
        </div>

        <p className="text-[10px] font-medium uppercase tracking-widest text-ink-soft">
          {cashierName} - Expires {currentTime}
        </p>
      </div>

      {/* Search */}
      <MenuSearch value={searchQuery} onChange={setSearchQuery} />

      {/* Category filters */}
      <CategoryFilter
        categories={MENU_CATEGORIES}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* Menu information */}
      <div className="flex items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="text-[10px] font-medium uppercase tracking-widest text-ink-soft"
        >
          {availableCount} available
        </p>

        {happyHourActive && (
          <p className="text-[10px] font-medium uppercase tracking-widest text-plum-700">
            Happy hour
          </p>
        )}
      </div>

      {/* Product grid */}
      <MenuGrid
        items={filteredMenu}
        happyHourActive={happyHourActive}
        onAdd={onAdd}
        onCustomize={onCustomize}
        onResetFilters={resetFilters}
      />
    </section>
  );
}
