import { useState } from "react";
import type { Cafe } from "../types";

interface UseCafeSelectionOptions {
  cafes: readonly Cafe[];
  assignedCafe: string | null;
  canSelectCafe: boolean;
}

export function useCafeSelection({
  cafes,
  assignedCafe,
  canSelectCafe,
}: UseCafeSelectionOptions) {
  const [selectedCafe, setSelectedCafe] = useState<string | null>(null);

  const currentCafe =
    assignedCafe ?? (canSelectCafe ? selectedCafe : null) ?? "All cafes";

  function selectCafe(cafeName: string | null): boolean {
    if (!canSelectCafe || assignedCafe !== null) {
      return false;
    }

    if (cafeName === null) {
      setSelectedCafe(null);
      return true;
    }

    const cafe = cafes.find((item) => item.name === cafeName);

    if (!cafe || !cafe.active) {
      return false;
    }

    setSelectedCafe(cafe.name);

    return true;
  }

  return {
    selectedCafe,
    currentCafe,
    selectCafe,
  };
}
