import { type Investment } from "../types/investment";
import { useLivePrice } from "../hooks/useLivePrice";
import { useTheme } from "../context/ThemeContext";

interface PortfolioSummaryProps {
  cryptoInvestments: Investment[];
  stockInvestments: Investment[];
}

export default function PortfolioSummary({
  cryptoInvestments,
  stockInvestments,
}: PortfolioSummaryProps) {
  const { theme } = useTheme();

  const allInvestments = [...cryptoInvestments, ...stockInvestments].filter(
    (inv) => inv.totalQuantity > 0
  );

  if (allInvestments.length === 0) {
    return null;
  }

  return <PortfolioContent investments={allInvestments} theme={theme} />;
}

function PortfolioContent({
  investments,
  theme,
}: {
  investments: Investment[];
  theme: string;
}) {
  const isDark = theme === "dark";

  // Fetch live prices for all investments
  const performances = investments.map((inv) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { price } = useLivePrice(inv.ticker, inv.type);

    const totalInvested = inv.transactions
      .filter((t) => t.type === "buy")
      .reduce((sum, t) => sum + t.totalValue, 0);

    const currentValue = inv.totalQuantity * price;
    const gainLoss = currentValue - totalInvested;

    return {
      name: inv.name,
      ticker: inv.ticker,
      type: inv.type,
      currentValue,
      totalInvested,
      gainLoss,
    };
  });

  const totalValue = performances.reduce((sum, p) => sum + p.currentValue, 0);
  const totalInvested = performances.reduce(
    (sum, p) => sum + p.totalInvested,
    0
  );
  const totalGainLoss = totalValue - totalInvested;
  const totalGainLossPercent =
    totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

  const cryptoValue = performances
    .filter((p) => p.type === "crypto")
    .reduce((sum, p) => sum + p.currentValue, 0);

  const stockValue = performances
    .filter((p) => p.type === "stock")
    .reduce((sum, p) => sum + p.currentValue, 0);

  const cryptoPercent = totalValue > 0 ? (cryptoValue / totalValue) * 100 : 0;
  const stockPercent = totalValue > 0 ? (stockValue / totalValue) * 100 : 0;

  return (
    <div className="space-y-10">
      {/* Total Portfolio - Centered */}
      <div
        className="p-12 border transition-all duration-500 text-center"
        style={{
          borderColor: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.1)",
          borderRadius: "2px",
        }}
      >
        <p
          className="text-sm font-light tracking-widest mb-10"
          style={{
            color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            letterSpacing: "0.15em",
          }}
        >
          TOTAL PORTFOLIO VALUE
        </p>
        <p
          className="text-7xl font-light mb-8"
          style={{
            fontWeight: 300,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          $
          {totalValue.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>
        <div className="flex items-baseline justify-center gap-4 mb-8">
          <span
            className="text-2xl font-light"
            style={{
              color:
                totalGainLoss >= 0
                  ? isDark
                    ? "#10b981"
                    : "#059669"
                  : isDark
                  ? "#ef4444"
                  : "#dc2626",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {totalGainLoss >= 0 ? "+" : ""}$
            {Math.abs(totalGainLoss).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span
            className="text-base font-light"
            style={{
              color:
                totalGainLoss >= 0
                  ? isDark
                    ? "#10b981"
                    : "#059669"
                  : isDark
                  ? "#ef4444"
                  : "#dc2626",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            ({totalGainLoss >= 0 ? "+" : ""}
            {totalGainLossPercent.toFixed(2)}%)
          </span>
        </div>
        <p
          className="text-sm font-light"
          style={{
            color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          Total Invested: $
          {totalInvested.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>
      </div>

      {/* Allocation Grid - Centered */}
      <div className="grid grid-cols-2 gap-8">
        <div
          className="p-10 border transition-all duration-500 text-center"
          style={{
            borderColor: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.1)",
            borderRadius: "2px",
          }}
        >
          <p
            className="text-sm font-light tracking-widest mb-8"
            style={{
              color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
              letterSpacing: "0.15em",
            }}
          >
            CRYPTO HOLDINGS
          </p>
          <p
            className="text-4xl font-light mb-4"
            style={{
              fontWeight: 300,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            $
            {cryptoValue.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}
          </p>
          <p
            className="text-sm font-light"
            style={{
              color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {cryptoPercent.toFixed(1)}% of portfolio
          </p>
        </div>

        <div
          className="p-10 border transition-all duration-500 text-center"
          style={{
            borderColor: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.1)",
            borderRadius: "2px",
          }}
        >
          <p
            className="text-sm font-light tracking-widest mb-8"
            style={{
              color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
              letterSpacing: "0.15em",
            }}
          >
            STOCK HOLDINGS
          </p>
          <p
            className="text-4xl font-light mb-4"
            style={{
              fontWeight: 300,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            $
            {stockValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p
            className="text-sm font-light"
            style={{
              color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {stockPercent.toFixed(1)}% of portfolio
          </p>
        </div>
      </div>
    </div>
  );
}
