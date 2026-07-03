import { createContext, useContext, useEffect, useState } from "react";
import { fetchHoldings } from "../api/mockHoldings";
import { fetchCapitalGains } from "../api/mockCapitalGains";
import { calculateFromSelectedHoldings, getRealisedGains } from "../utils/calculations";

const HoldingsContext = createContext();

export function HoldingsProvider({ children }) {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdingsData, gainsData]) => {
        setHoldings(holdingsData);
        setCapitalGains(gainsData);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load data. Please try again.");
        setLoading(false);
      });
  }, []);

  function toggleHolding(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function toggleAll() {
    if (selectedIds.length === holdings.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(holdings.map((h) => h.id));
    }
  }

  // Pre-harvesting = raw data from Capital Gains API
  const preHarvesting = capitalGains;

  // After-harvesting = mirrors pre-harvesting initially, updates on selection
  const afterHarvesting =
    selectedIds.length === 0
      ? capitalGains
      : calculateFromSelectedHoldings(holdings, selectedIds);

  const preRealised = preHarvesting ? getRealisedGains(preHarvesting) : 0;
  const afterRealised = afterHarvesting ? getRealisedGains(afterHarvesting) : 0;
  const savings = preRealised - afterRealised;

  const value = {
    holdings,
    selectedIds,
    toggleHolding,
    toggleAll,
    preHarvesting,
    afterHarvesting,
    preRealised,
    afterRealised,
    savings,
    loading,
    error,
  };

  return (
    <HoldingsContext.Provider value={value}>
      {children}
    </HoldingsContext.Provider>
  );
}

export function useHoldings() {
  return useContext(HoldingsContext);
}