import { MenuCategory, MenuCategoryOption } from "../../types/menu";
import { Button } from "../Button";

interface CategoryFilterProps {
  categories: readonly MenuCategoryOption[];
  selectedCategory: MenuCategory | "all";
  onSelect: (category: MenuCategory | "all") => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Menu categories"
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((category) => {
        const isSelected = selectedCategory === category.id;

        return (
          <Button
            key={category.id}
            type="button"
            variant={isSelected ? "soft" : "quiet"}
            size="sm"
            fullWidth={false}
            aria-pressed={isSelected}
            onClick={() => onSelect(category.id)}
            className="border-plum-700/20"
          >
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}
