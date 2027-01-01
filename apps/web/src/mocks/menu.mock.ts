import type { MenuItem, MenuCategoryOption } from "../types/menu";

export const MENU_CATEGORIES: MenuCategoryOption[] = [
  { id: "all", label: "All items" },
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea" },
  { id: "bites", label: "Bites" },
  { id: "frappes", label: "Frappes" },
];

export const MOCK_MENU: MenuItem[] = [
  {
    id: "cortado",
    code: "COF-014",
    name: "Cortado",
    category: "coffee",
    available: true,
    happyHourEligible: true,
    variants: [
      { id: "3oz", name: "3 oz", price: 160 },
      { id: "5oz", name: "5 oz", price: 200 },
    ],
  },

  {
    id: "caramel-latte",
    code: "COF-022",
    name: "Caramel Latte",
    category: "coffee",
    available: true,
    happyHourEligible: true,
    variants: [
      { id: "8oz", name: "8 oz", price: 240 },
      { id: "12oz", name: "12 oz", price: 300 },
    ],
  },

  {
    id: "masala-chai",
    code: "TEA-006",
    name: "Masala Chai",
    category: "tea",
    available: true,
    happyHourEligible: false,
    variants: [
      { id: "6oz", name: "6 oz", price: 120 },
      { id: "8oz", name: "8 oz", price: 150 },
    ],
  },

  {
    id: "mushroom-melt",
    code: "KIT-012",
    name: "Mushroom Melt",
    category: "bites",
    available: true,
    happyHourEligible: false,
    variants: [
      {
        id: "regular",
        name: "Regular",
        price: 280,
      },
    ],
  },

  {
    id: "oreo-frappe",
    code: "FRP-004",
    name: "Oreo Frappe",
    category: "frappes",
    available: true,
    happyHourEligible: false,
    variants: [
      { id: "12oz", name: "12 oz", price: 260 },
      { id: "16oz", name: "16 oz", price: 320 },
    ],
  },

  {
    id: "chamomile-tea",
    code: "TEA-013",
    name: "Chamomile Tea",
    category: "tea",
    available: true,
    happyHourEligible: false,
    variants: [
      { id: "8oz", name: "8 oz", price: 140 },
      { id: "12oz", name: "12 oz", price: 180 },
    ],
  },
];
