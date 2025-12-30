import { useState } from "react";
import { type Investment } from "../types/investment";
import { useLivePrice } from "../hooks/useLivePrice";
import { useTheme } from "../context/ThemeContext";
import CommentsSection from "./CommentsSection";

interface InvestmentCardProps {
  investment: Investment;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function InvestmentCard({
  investment,
  isExpanded,
  onToggle,
}: InvestmentCardProps) {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<"info" | "thesis" | "comments">(
    "info"
  );
  const { price, change24h, loading } = useLivePrice(
    investment.ticker,
    investment.type
  );

  const isDark = theme === "dark";
  const isPositive = change24h >= 0;

  const totalInvested = investment.transactions
    .filter((t) => t.type === "buy")
    .reduce((sum, t) => sum + t.totalValue, 0);

  const currentValue = investment.totalQuantity * price;
  const gainLoss = currentValue - totalInvested;
  const gainLossPercent =
    totalInvested > 0 ? (gainLoss / totalInvested) * 100 : 0;

  return (
    <div
      className="border transition-all duration-500"
      style={{
        borderColor: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.1)",
        borderRadius: "2px",
      }}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full p-8 flex items-center justify-between transition-all duration-300 group"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = isDark
            ? "rgba(255,255,255,0.02)"
            : "rgba(0,0,0,0.02)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        <div className="text-left">
          <h3 className="text-xl font-light mb-1" style={{ fontWeight: 400 }}>
            {investment.name}
          </h3>
          <p
            className="text-xs font-light tracking-wider"
            style={{
              color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
              letterSpacing: "0.1em",
            }}
          >
            {investment.ticker}
          </p>
        </div>

        <div className="flex items-center gap-8">
          {loading ? (
            <div
              className="text-sm font-light"
              style={{
                color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
              }}
            >
              Loading...
            </div>
          ) : (
            <div className="text-right">
              <p
                className="text-xl font-light mb-1"
                style={{
                  fontWeight: 300,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                $
                {price.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p
                className="text-xs font-light"
                style={{
                  color: isPositive
                    ? isDark
                      ? "#10b981"
                      : "#059669"
                    : isDark
                    ? "#ef4444"
                    : "#dc2626",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {isPositive ? "↑" : "↓"} {Math.abs(change24h).toFixed(2)}%
              </p>
            </div>
          )}
          <svg
            className="w-4 h-4 transition-transform duration-300"
            style={{
              color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
              transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            }}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div
          className="border-t transition-all duration-500 overflow-hidden expand-transition"
          style={{
            borderColor: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.1)",
          }}
        >
          {/* Holdings Summary */}
          <div
            className="p-6 border-b transition-all duration-500"
            style={{
              borderColor: isDark
                ? "rgba(255,255,255,0.18)"
                : "rgba(0,0,0,0.1)",
              backgroundColor: isDark
                ? "rgba(255,255,255,0.02)"
                : "rgba(0,0,0,0.02)",
            }}
          >
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p
                  className="text-xs font-light tracking-widest mb-2"
                  style={{
                    color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
                    letterSpacing: "0.1em",
                  }}
                >
                  HOLDINGS
                </p>
                <p
                  className="text-lg font-light"
                  style={{
                    fontWeight: 300,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {investment.totalQuantity.toLocaleString()}{" "}
                  {investment.ticker}
                </p>
              </div>
              <div>
                <p
                  className="text-xs font-light tracking-widest mb-2"
                  style={{
                    color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
                    letterSpacing: "0.1em",
                  }}
                >
                  VALUE
                </p>
                <p
                  className="text-lg font-light"
                  style={{
                    fontWeight: 300,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  $
                  {currentValue.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
              <div>
                <p
                  className="text-xs font-light tracking-widest mb-2"
                  style={{
                    color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
                    letterSpacing: "0.1em",
                  }}
                >
                  RETURN
                </p>
                <p
                  className="text-lg font-light"
                  style={{
                    fontWeight: 300,
                    color:
                      gainLoss >= 0
                        ? isDark
                          ? "#10b981"
                          : "#059669"
                        : isDark
                        ? "#ef4444"
                        : "#dc2626",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {gainLoss >= 0 ? "+" : ""}
                  {gainLossPercent.toFixed(2)}%
                </p>
              </div>
            </div>
          </div>

          {/* Tabs - Better spacing */}
          <div
            className="flex justify-center gap-16 border-b py-6 transition-all duration-500"
            style={{
              borderColor: isDark
                ? "rgba(255,255,255,0.18)"
                : "rgba(0,0,0,0.1)",
            }}
          >
            <button
              onClick={() => setActiveTab("info")}
              className="pb-2 text-sm font-light tracking-widest transition-all duration-300 relative"
              style={{
                color:
                  activeTab === "info"
                    ? isDark
                      ? "#ffffff"
                      : "#000000"
                    : isDark
                    ? "rgba(255,255,255,0.4)"
                    : "rgba(0,0,0,0.4)",
                fontWeight: activeTab === "info" ? 500 : 300,
                letterSpacing: "0.15em",
              }}
            >
              KEY INFO
              {activeTab === "info" && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ backgroundColor: isDark ? "#ffffff" : "#000000" }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("thesis")}
              className="pb-2 text-sm font-light tracking-widest transition-all duration-300 relative"
              style={{
                color:
                  activeTab === "thesis"
                    ? isDark
                      ? "#ffffff"
                      : "#000000"
                    : isDark
                    ? "rgba(255,255,255,0.4)"
                    : "rgba(0,0,0,0.4)",
                fontWeight: activeTab === "thesis" ? 500 : 300,
                letterSpacing: "0.15em",
              }}
            >
              THESIS
              {activeTab === "thesis" && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ backgroundColor: isDark ? "#ffffff" : "#000000" }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("comments")}
              className="pb-2 text-sm font-light tracking-widest transition-all duration-300 relative"
              style={{
                color:
                  activeTab === "comments"
                    ? isDark
                      ? "#ffffff"
                      : "#000000"
                    : isDark
                    ? "rgba(255,255,255,0.4)"
                    : "rgba(0,0,0,0.4)",
                fontWeight: activeTab === "comments" ? 500 : 300,
                letterSpacing: "0.15em",
              }}
            >
              COMMENTS
              {activeTab === "comments" && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ backgroundColor: isDark ? "#ffffff" : "#000000" }}
                />
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12 lg:p-16">
            {activeTab === "info" && (
              <ul className="space-y-6 animate-fadeIn">
                {investment.keyInfo.map((info, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-6 text-sm font-light leading-relaxed transition-all duration-500"
                    style={{
                      color: isDark
                        ? "rgba(255,255,255,0.7)"
                        : "rgba(0,0,0,0.7)",
                      animation: `slideInUp 0.6s ease-out ${
                        index * 0.08
                      }s backwards`,
                    }}
                  >
                    <span
                      style={{
                        color: isDark
                          ? "rgba(255,255,255,0.3)"
                          : "rgba(0,0,0,0.3)",
                        marginTop: "2px",
                        flexShrink: 0,
                      }}
                    >
                      –
                    </span>
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "thesis" && (
              <div
                className="text-sm font-light leading-relaxed animate-fadeIn"
                style={{
                  color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.7)",
                }}
              >
                {investment.thesis}
              </div>
            )}

            {activeTab === "comments" && (
              <div className="animate-fadeIn">
                <CommentsSection
                  comments={investment.comments}
                  isDark={isDark}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
