export type OrderSource = "counter" | "table-qr";

export interface SelectedModifier {
  groupId: string;
  optionId: string;
  name: string;
  price: number;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  code: string;

  variantId: string;
  variantName: string;

  unitPrice: number;
  quantity: number;

  modifiers: SelectedModifier[];
  notes?: string;

  happyHourEligible: boolean;
}

export interface OrderDetails {
  guestName: string;
  source: OrderSource;
  cafeId: string;
  items: OrderItem[];
}

export interface OrderSummary {
  subtotal: number;
  discount: number;
  taxableAmount: number;
  gst: number;
  total: number;
}
