import { useState } from "react";
import type { MenuItem, MenuCategory } from "../types/menu";

type CategoryFilter = MenuCategory | "all";

export function useMenuFilter(menu: readonly MenuItem[]) {
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMenu = menu.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const availableCount = filteredMenu.filter((item) => item.available).length;

  function resetFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
  }

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredMenu,
    availableCount,
    resetFilters,
  };
}
