import { useState } from "react";
import { type InvestmentType } from "./types/investment";
import { useTheme } from "./context/ThemeContext";
import { useInvestmentData } from "./hooks/useInvestmentData";
import InvestmentCard from "./components/InvestmentCard";
import PortfolioSummary from "./components/PortfolioSummary";
import InvestmentTypeSelector from "./components/InvestmentTypeSelector";

function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    data: investmentData,
    loading,
    error,
    refreshData,
  } = useInvestmentData();
  const [activeType, setActiveType] = useState<InvestmentType | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const isDark = theme === "dark";

  if (loading) {
    return (
      <div
        className="min-h-screen transition-all duration-500 ease-in-out flex flex-col items-center justify-center"
        style={{
          backgroundColor: isDark ? "#000000" : "#ffffff",
          color: isDark ? "#ffffff" : "#000000",
        }}
      >
        <p
          className="text-sm font-light tracking-widest"
          style={{
            color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            letterSpacing: "0.1em",
          }}
        >
          LOADING PORTFOLIO DATA...
        </p>
      </div>
    );
  }

  if (error || !investmentData) {
    return (
      <div
        className="min-h-screen transition-all duration-500 ease-in-out flex flex-col items-center justify-center"
        style={{
          backgroundColor: isDark ? "#000000" : "#ffffff",
          color: isDark ? "#ffffff" : "#000000",
        }}
      >
        <div className="text-center space-y-4">
          <p
            className="text-sm font-light tracking-widest"
            style={{
              color: isDark ? "#ef4444" : "#dc2626",
              letterSpacing: "0.1em",
            }}
          >
            ERROR LOADING DATA
          </p>
          <p
            className="text-xs font-light"
            style={{
              color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            }}
          >
            {error || "Unable to load investment data"}
          </p>
          <button
            onClick={refreshData}
            className="mt-4 px-6 py-2 text-xs font-light tracking-widest border transition-all duration-300"
            style={{
              borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)",
              color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.7)",
              letterSpacing: "0.1em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = isDark
                ? "rgba(255,255,255,0.5)"
                : "rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = isDark
                ? "rgba(255,255,255,0.2)"
                : "rgba(0,0,0,0.2)";
            }}
          >
            RETRY
          </button>
        </div>
      </div>
    );
  }

  const currentInvestments =
    activeType === "crypto"
      ? investmentData.crypto
      : activeType === "stock"
      ? investmentData.stocks
      : [];

  return (
    <div
      className="min-h-screen transition-all duration-500 ease-in-out flex flex-col items-center justify-start"
      style={{
        backgroundColor: isDark ? "#000000" : "#ffffff",
        color: isDark ? "#ffffff" : "#000000",
        paddingTop: "4rem",
        paddingBottom: "6rem",
      }}
    >
      {/* Theme Toggle - Fixed top right */}
      <div className="fixed top-8 right-8 z-50">
        <button
          onClick={toggleTheme}
          className="p-4 transition-all duration-300 border group"
          style={{
            borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            borderRadius: "50%",
          }}
          aria-label="Toggle theme"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = isDark
              ? "rgba(255,255,255,0.3)"
              : "rgba(0,0,0,0.3)";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(0,0,0,0.1)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {isDark ? (
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Refresh Data Button - Optional */}
      <div className="fixed top-8 left-8 z-50">
        <button
          onClick={refreshData}
          className="p-4 transition-all duration-300 border group"
          style={{
            borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            borderRadius: "50%",
          }}
          aria-label="Refresh data"
          title="Refresh investment data from source"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = isDark
              ? "rgba(255,255,255,0.3)"
              : "rgba(0,0,0,0.3)";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(0,0,0,0.1)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <svg
            className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.995-3.7m0 0h-4.993m4.993 0l-3.181-3.183"
            />
          </svg>
        </button>
      </div>

      <div className="w-full max-w-5xl px-4">
        {/* Header - Centered */}
        <header className="text-center mb-20">
          <h1
            className="text-6xl font-light tracking-tight mb-6"
            style={{ fontWeight: 300 }}
          >
            Investment Portfolio
          </h1>
          <p
            className="text-base font-light"
            style={{
              color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
              letterSpacing: "0.08em",
            }}
          >
            CURATED POSITIONS & ANALYSIS
          </p>
        </header>

        {/* Spacing */}
        <div className="h-12" />

        {/* Portfolio Summary - Centered */}
        <div>
          <PortfolioSummary
            cryptoInvestments={investmentData.crypto}
            stockInvestments={investmentData.stocks}
          />
        </div>

        {/* Spacing */}
        <div className="h-16" />

        {/* Investment Type Selection - Modern Switch */}
        <div className="flex justify-center">
          <InvestmentTypeSelector
            activeType={activeType}
            onTypeChange={setActiveType}
            theme={theme}
          />
        </div>

        {/* Spacing */}
        <div className="h-16" />

        {/* Investment Cards */}
        {activeType && (
          <div className="space-y-16 mb-24 animate-fadeIn">
            {currentInvestments.map((investment, index) => (
              <div
                key={investment.id}
                className="transition-all duration-700 opacity-100 scale-100"
                style={{
                  animation: `slideInUp 0.6s ease-out ${
                    index * 0.1
                  }s backwards`,
                }}
              >
                <InvestmentCard
                  investment={investment}
                  isExpanded={expandedId === investment.id}
                  onToggle={() =>
                    setExpandedId(
                      expandedId === investment.id ? null : investment.id
                    )
                  }
                />
              </div>
            ))}
          </div>
        )}

        {/* Spacing */}
        <div className="h-12" />

        {/* Footer - Centered */}
        <footer
          className="text-center text-sm font-light tracking-wider"
          style={{
            color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)",
            letterSpacing: "0.12em",
          }}
        >
          DATA UPDATES IN REAL-TIME • NOT FINANCIAL ADVICE
        </footer>
      </div>
    </div>
  );
}

export default App;
