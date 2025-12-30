import { useState, useEffect } from "react";
import { type InvestmentType } from "../types/investment";

interface PriceData {
  price: number;
  change24h: number;
  loading: boolean;
}

export function useLivePrice(ticker: string, type: InvestmentType): PriceData {
  const [priceData, setPriceData] = useState<PriceData>({
    price: 0,
    change24h: 0,
    loading: true,
  });

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, [ticker, type]);

  const fetchPrice = async () => {
    try {
      if (type === "crypto") {
        await fetchCryptoPrice();
      } else {
        // For stocks, use placeholder data
        setPriceData({
          price: 15,
          change24h: 2.5,
          loading: false,
        });
      }
    } catch (error) {
      console.error("Price fetch error:", error);
      setPriceData({ price: 0, change24h: 0, loading: false });
    }
  };

  const fetchCryptoPrice = async () => {
    const coinIds: { [key: string]: string } = {
      BTC: "bitcoin",
      ETH: "ethereum",
      ZEC: "zcash",
      SOL: "solana",
    };

    const coinId = coinIds[ticker];
    if (!coinId) {
      setPriceData({ price: 0, change24h: 0, loading: false });
      return;
    }

    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`
    );

    if (!response.ok) throw new Error("Failed to fetch price");

    const data = await response.json();
    const coinData = data[coinId];

    setPriceData({
      price: coinData.usd,
      change24h: coinData.usd_24h_change || 0,
      loading: false,
    });
  };

  return priceData;
}
