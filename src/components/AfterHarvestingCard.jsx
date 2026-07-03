import { useHoldings } from "../context/HoldingsContext";

function formatMoney(num) {
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

export default function AfterHarvestingCard() {
  const { afterHarvesting, afterRealised, savings } = useHoldings();

  if (!afterHarvesting) return null;

  const showSavings = savings > 0;

  return (
    <div className="bg-blue-600 text-white rounded-xl p-6 w-full">
      <h2 className="text-lg font-semibold mb-4">After Harvesting</h2>

      <div className="grid grid-cols-3 text-sm text-blue-200 mb-2">
        <span></span>
        <span className="text-right">Short-term</span>
        <span className="text-right">Long-term</span>
      </div>

      <Row
        label="Profits"
        stcg={afterHarvesting.stcg.profits}
        ltcg={afterHarvesting.ltcg.profits}
      />
      <Row
        label="Losses"
        stcg={afterHarvesting.stcg.losses}
        ltcg={afterHarvesting.ltcg.losses}
      />
      <Row
        label="Net Capital Gains"
        stcg={afterHarvesting.stcg.profits - afterHarvesting.stcg.losses}
        ltcg={afterHarvesting.ltcg.profits - afterHarvesting.ltcg.losses}
      />

      <div className="mt-6 pt-4 border-t border-blue-400">
        <p className="text-sm text-blue-200">Effective Capital Gains</p>
        <p className="text-2xl font-bold">{formatMoney(afterRealised)}</p>
      </div>

      {showSavings && (
        <div className="mt-4 bg-blue-700 rounded-lg p-3 text-sm font-medium">
          You're going to save {formatMoney(savings)}
        </div>
      )}
    </div>
  );
}

function Row({ label, stcg, ltcg }) {
  return (
    <div className="grid grid-cols-3 py-1.5 text-sm">
      <span className="text-blue-100">{label}</span>
      <span className="text-right">{formatMoney(stcg)}</span>
      <span className="text-right">{formatMoney(ltcg)}</span>
    </div>
  );
}
