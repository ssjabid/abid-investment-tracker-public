import { type InvestmentData } from "../types/investment";

// This is sample data - you'll replace this with your exported JSON
export const sampleData: InvestmentData = {
  crypto: [
    {
      id: "btc-1",
      name: "Bitcoin",
      ticker: "BTC",
      type: "crypto",
      keyInfo: [
        "Leading cryptocurrency by market cap",
        "Digital store of value",
        "Fixed supply of 21 million coins",
        "Institutional adoption growing",
      ],
      thesis:
        "Bitcoin represents a fundamental shift in how we think about money and value storage. As central banks continue monetary expansion, Bitcoin's fixed supply makes it an attractive hedge against inflation.",
      comments: [
        {
          id: "comment-btc-1",
          text: "Strong buy signal after the recent pullback. Bitcoin is consolidating around key support levels.",
          timestamp: "2025-12-28T14:30:00",
        },
        {
          id: "comment-btc-2",
          text: "Fed decision coming up - could be a catalyst for movement. Keep an eye on inflation data.",
          timestamp: "2025-12-27T09:15:00",
        },
        {
          id: "comment-btc-3",
          text: "Institutional inflows have been steady. Positive sign for long-term outlook.",
          timestamp: "2025-12-25T16:45:00",
        },
      ],
      transactions: [
        {
          id: "txn1",
          type: "buy",
          quantity: 1,
          pricePerUnit: 90000,
          totalValue: 90000,
          date: "2025-12-01",
          notes: "Initial position",
        },
      ],
      totalQuantity: 1,
    },
    {
      id: "eth-1",
      name: "Ethereum",
      ticker: "ETH",
      type: "crypto",
      keyInfo: [
        "Leading smart contract platform",
        "Proof of Stake consensus",
        "Foundation of DeFi ecosystem",
        "Active developer community",
      ],
      thesis:
        "Ethereum is the infrastructure layer for decentralized applications. The transition to Proof of Stake and Layer 2 scaling solutions position it well for mainstream adoption.",
      comments: [
        {
          id: "comment-eth-1",
          text: "Layer 2 solutions are scaling nicely. Arbitrum and Optimism seeing good adoption.",
          timestamp: "2025-12-29T11:20:00",
        },
        {
          id: "comment-eth-2",
          text: "ETH/BTC ratio looking interesting. Could see relative strength if BTC consolidates.",
          timestamp: "2025-12-26T13:45:00",
        },
      ],
      transactions: [
        {
          id: "txn2",
          type: "buy",
          quantity: 2,
          pricePerUnit: 2000,
          totalValue: 4000,
          date: "2025-12-15",
        },
      ],
      totalQuantity: 2,
    },
  ],
  stocks: [
    {
      id: "cifr-1",
      name: "Cipher Mining",
      ticker: "CIFR",
      type: "stock",
      keyInfo: [
        "Bitcoin mining infrastructure",
        "Focus on renewable energy",
        "Strategic US locations",
        "Expanding capacity",
      ],
      thesis:
        "CIFR provides exposure to Bitcoin mining with a focus on sustainable energy sources. Their strategic positioning in low-cost energy markets gives them a competitive advantage.",
      comments: [
        {
          id: "comment-cifr-1",
          text: "Q3 mining profitability came in ahead of expectations. Looking forward to Q4 guidance.",
          timestamp: "2025-12-24T10:00:00",
        },
        {
          id: "comment-cifr-2",
          text: "Renewable energy infrastructure investments are paying off. Operating costs down 15%.",
          timestamp: "2025-12-22T15:30:00",
        },
        {
          id: "comment-cifr-3",
          text: "New facility coming online in Q1 2026. Capacity increase of 25% expected.",
          timestamp: "2025-12-20T08:45:00",
        },
      ],
      transactions: [
        {
          id: "txn3",
          type: "buy",
          quantity: 100,
          pricePerUnit: 10,
          totalValue: 1000,
          date: "2025-11-20",
        },
      ],
      totalQuantity: 100,
    },
  ],
};
