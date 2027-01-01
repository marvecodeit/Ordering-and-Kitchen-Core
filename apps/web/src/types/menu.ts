export type MenuCategory = "coffee" | "tea" | "bites" | "frappes";

export interface MenuVariant {
  id: string;
  name: string;
  price: number;
}

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

export interface ModifierGroup {
  id: string;
  name: string;
  required: boolean;
  minSelections: number;
  maxSelections: number;
  options: ModifierOption[];
}

export interface MenuItem {
  id: string;
  code: string;
  name: string;
  category: MenuCategory;
  available: boolean;
  variants: MenuVariant[];
  modifierGroups?: ModifierGroup[];
  happyHourEligible: boolean;
}

export interface MenuCategoryOption {
  id: MenuCategory | "all";
  label: string;
}
