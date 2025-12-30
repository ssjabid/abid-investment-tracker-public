import { useState, useRef, useEffect } from "react";
import { type InvestmentType } from "../types/investment";

interface InvestmentTypeSelectorProps {
  activeType: InvestmentType | null;
  onTypeChange: (type: InvestmentType | null) => void;
  theme: string;
}

export default function InvestmentTypeSelector({
  activeType,
  onTypeChange,
  theme,
}: InvestmentTypeSelectorProps) {
  const isDark = theme === "dark";
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options: { value: InvestmentType; label: string }[] = [
    { value: "crypto", label: "CRYPTO" },
    { value: "stock", label: "STOCKS" },
  ];

  const selectedLabel = options.find((opt) => opt.value === activeType)?.label;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value: InvestmentType) => {
    onTypeChange(value === activeType ? null : value);
    setIsOpen(false);
  };

  return (
    <div className="relative w-64" ref={dropdownRef} style={{ zIndex: 40 }}>
      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between transition-all duration-300 border"
        style={{
          borderColor: isOpen
            ? isDark
              ? "rgba(255,255,255,0.3)"
              : "rgba(0,0,0,0.3)"
            : isDark
            ? "rgba(255,255,255,0.1)"
            : "rgba(0,0,0,0.1)",
          backgroundColor: isOpen
            ? isDark
              ? "rgba(255,255,255,0.05)"
              : "rgba(0,0,0,0.02)"
            : "transparent",
          borderRadius: "2px",
        }}
        onMouseEnter={(e) => {
          if (!isOpen) {
            (e.currentTarget as HTMLButtonElement).style.borderColor = isDark
              ? "rgba(255,255,255,0.2)"
              : "rgba(0,0,0,0.2)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isOpen) {
            (e.currentTarget as HTMLButtonElement).style.borderColor = isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(0,0,0,0.1)";
          }
        }}
      >
        <span
          className="text-sm font-light tracking-widest"
          style={{
            color: activeType
              ? isDark
                ? "#ffffff"
                : "#000000"
              : isDark
              ? "rgba(255,255,255,0.4)"
              : "rgba(0,0,0,0.4)",
            fontWeight: activeType ? 500 : 300,
            letterSpacing: "0.1em",
          }}
        >
          {selectedLabel || "SELECT CATEGORY"}
        </span>
        <svg
          className="w-4 h-4 transition-transform duration-300"
          style={{
            color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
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
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute top-full left-0 right-0 mt-2 border shadow-lg animate-fadeIn"
          style={{
            backgroundColor: isDark ? "#000000" : "#ffffff",
            borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            borderRadius: "2px",
          }}
        >
          <div
            className="divide-y"
            style={{
              borderColor: isDark
                ? "rgba(255,255,255,0.05)"
                : "rgba(0,0,0,0.05)",
            }}
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className="w-full px-6 py-4 text-left transition-all duration-200 flex items-center justify-between hover:no-underline"
                style={{
                  backgroundColor:
                    activeType === option.value
                      ? isDark
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(0,0,0,0.04)"
                      : "transparent",
                  color:
                    activeType === option.value
                      ? isDark
                        ? "#ffffff"
                        : "#000000"
                      : isDark
                      ? "rgba(255,255,255,0.6)"
                      : "rgba(0,0,0,0.6)",
                  fontWeight: activeType === option.value ? 500 : 400,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.backgroundColor = isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.02)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.backgroundColor =
                    activeType === option.value
                      ? isDark
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(0,0,0,0.04)"
                      : "transparent";
                }}
              >
                <span
                  className="text-sm font-light tracking-widest"
                  style={{
                    letterSpacing: "0.1em",
                  }}
                >
                  {option.label}
                </span>
                {activeType === option.value && (
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
