import { useState, useEffect } from "react";
import { type InvestmentData } from "../types/investment";

interface UseInvestmentDataReturn {
  data: InvestmentData | null;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

export function useInvestmentData(): UseInvestmentDataReturn {
  const [data, setData] = useState<InvestmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get GitHub token from environment variable
      const githubToken = import.meta.env.VITE_GITHUB_TOKEN;

      if (!githubToken) {
        throw new Error(
          "GitHub token not configured. Add VITE_GITHUB_TOKEN to .env"
        );
      }

      console.log("📥 Fetching from GitHub API (private repo)...");

      // Use GitHub API for private repos (requires token)
      const apiUrl =
        "https://api.github.com/repos/ssjabid/abid-investment-data/contents/investments.json";

      const response = await fetch(apiUrl, {
        headers: {
          Authorization: `token ${githubToken}`,
          Accept: "application/vnd.github.v3.raw",
        },
      });

      if (response.ok) {
        const jsonData = await response.json();
        setData(jsonData);
        console.log("✅ Loaded data from GitHub (private repo)");
        setLoading(false);
        return;
      } else if (response.status === 404) {
        throw new Error("File not found on GitHub");
      } else if (response.status === 401) {
        throw new Error("GitHub token is invalid or expired");
      } else {
        throw new Error(`GitHub API error: ${response.status}`);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load investment data";
      setError(errorMessage);
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    // Auto-refresh every 5 minutes to get latest data from GitHub
    const interval = setInterval(loadData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    data,
    loading,
    error,
    refreshData: loadData,
  };
}
