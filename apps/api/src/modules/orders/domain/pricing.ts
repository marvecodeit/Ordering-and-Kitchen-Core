/**
 * Server-side order totals (R14, A.4). All amounts are integer paise.
 *
 * BRD rules:
 *  1. Prices in the system exclude GST; GST at 5% is added on the bill.
 *  3. Choice prices are added to the size price.
 */

export const GST_PERCENT = 5;

export interface LineInput {
  sizePricePaise: number;
  choiceDeltasPaise: number[];
  quantity: number;
}

export interface OrderTotals {
  subtotalPaise: number;
  gstPaise: number;
  totalPaise: number;
}

/** Percentage of an integer paise amount, rounded half up to the nearest paisa. */
export function percentOf(amountPaise: number, percent: number): number {
  return Math.floor((amountPaise * percent + 50) / 100);
}

/** Price of one unit: size price plus every choice (rule 3). */
export function unitPrice(line: Omit<LineInput, "quantity">): number {
  return line.sizePricePaise + line.choiceDeltasPaise.reduce((sum, d) => sum + d, 0);
}

export function totalOrder(lines: LineInput[]): OrderTotals {
  const subtotalPaise = lines.reduce((sum, l) => sum + unitPrice(l) * l.quantity, 0);
  const gstPaise = percentOf(subtotalPaise, GST_PERCENT);
  return { subtotalPaise, gstPaise, totalPaise: subtotalPaise + gstPaise };
}
