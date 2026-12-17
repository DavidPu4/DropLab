export interface Scenario {
  price: number;
  cost: number;
  shipping: number;
  ads: number;
  orders: number;
  feePercent: number;
  feeFixed: number;
  refundRate: number;
}

export interface Simulation {
  /** Contribution per order before ad spending, in USD. */
  unit: number;
  profit: number;
  revenue: number;
  /** Profit after ads as a percentage of gross revenue. */
  margin: number | null;
  /** Minimum whole orders to cover ad spending at the current price. */
  breakEven: number | null;
  /** Minimum positive price in USD to cover costs at the current order count. */
  breakEvenPrice: number | null;
}

export function simulate(input: Scenario): Simulation;
