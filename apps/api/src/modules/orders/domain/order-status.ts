import { OrderStatus } from "@prisma/client";

/**
 * Legal order status moves (A.3: "an illegal move is refused").
 *
 *   AWAITING_PAYMENT -> PLACED      payment recorded (D10: table-QR is paid first)
 *   PLACED           -> IN_PREP     bar/kitchen started
 *   IN_PREP          -> READY       everything made
 *   READY            -> COMPLETED   handed over
 *   any open status  -> CANCELLED
 *
 * COMPLETED and CANCELLED are final.
 */
export const ORDER_TRANSITIONS: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  AWAITING_PAYMENT: ["PLACED", "CANCELLED"],
  PLACED: ["IN_PREP", "CANCELLED"],
  IN_PREP: ["READY", "CANCELLED"],
  READY: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return ORDER_TRANSITIONS[from].includes(to);
}
