export type InvestmentType = "crypto" | "stock";

export interface Transaction {
  id: string;
  type: "buy" | "sell";
  quantity: number;
  pricePerUnit: number;
  totalValue: number;
  date: Date | string;
  notes?: string;
}

export interface Comment {
  id: string;
  text: string;
  timestamp: Date | string;
}

export interface Investment {
  id: string;
  name: string;
  ticker: string;
  type: InvestmentType;
  currentPrice?: number;
  keyInfo: string[];
  thesis: string;
  comments: Comment[];
  transactions: Transaction[];
  totalQuantity: number;
}

export interface InvestmentData {
  crypto: Investment[];
  stocks: Investment[];
}
