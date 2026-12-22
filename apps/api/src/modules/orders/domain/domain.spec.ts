import { OrderStatus } from "@prisma/client";
import { canTransition, ORDER_TRANSITIONS } from "./order-status";
import { percentOf, totalOrder, unitPrice } from "./pricing";

describe("order status transitions", () => {
  it.each([
    ["AWAITING_PAYMENT", "PLACED"],
    ["PLACED", "IN_PREP"],
    ["IN_PREP", "READY"],
    ["READY", "COMPLETED"],
    ["PLACED", "CANCELLED"],
  ] as [OrderStatus, OrderStatus][])("allows %s -> %s", (from, to) => {
    expect(canTransition(from, to)).toBe(true);
  });

  it.each([
    ["AWAITING_PAYMENT", "IN_PREP"], // cannot skip payment
    ["PLACED", "READY"], // cannot skip prep
    ["READY", "PLACED"], // no going back
    ["COMPLETED", "CANCELLED"],
    ["CANCELLED", "PLACED"],
    ["PLACED", "PLACED"],
  ] as [OrderStatus, OrderStatus][])("refuses %s -> %s", (from, to) => {
    expect(canTransition(from, to)).toBe(false);
  });

  it("has final states with no way out", () => {
    expect(ORDER_TRANSITIONS.COMPLETED).toEqual([]);
    expect(ORDER_TRANSITIONS.CANCELLED).toEqual([]);
  });
});

describe("pricing", () => {
  it("adds choice prices to the size price (rule 3)", () => {
    expect(unitPrice({ sizePricePaise: 22000, choiceDeltasPaise: [6000, 4000] })).toBe(32000);
  });

  it("multiplies by quantity and adds 5% GST (rule 1)", () => {
    const totals = totalOrder([
      { sizePricePaise: 26000, choiceDeltasPaise: [6000], quantity: 2 },
      { sizePricePaise: 15000, choiceDeltasPaise: [], quantity: 1 },
    ]);
    expect(totals).toEqual({ subtotalPaise: 79000, gstPaise: 3950, totalPaise: 82950 });
  });

  it("rounds GST half up to the paisa", () => {
    expect(percentOf(1010, 5)).toBe(51); // 50.5 -> 51
    expect(percentOf(1009, 5)).toBe(50); // 50.45 -> 50
  });
});
