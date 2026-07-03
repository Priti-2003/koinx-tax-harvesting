import { HoldingsProvider, useHoldings } from "./context/HoldingsContext";
import PreHarvestingCard from "./components/PreHarvestingCard";
import AfterHarvestingCard from "./components/AfterHarvestingCard";
import HoldingsTable from "./components/HoldingsTable";

function AppContent() {
  const { loading, error } = useHoldings();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p className="text-lg text-gray-400">Loading your tax data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p className="text-lg text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Tax Optimisation</h1>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
        <PreHarvestingCard />
        <AfterHarvestingCard />
      </div>
      <div className="max-w-4xl">
        <HoldingsTable />
      </div>
    </div>
  );
}

function App() {
  return (
    <HoldingsProvider>
      <AppContent />
    </HoldingsProvider>
  );
}

export default App;
