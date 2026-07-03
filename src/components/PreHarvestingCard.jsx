import { useHoldings } from "../context/HoldingsContext";

function formatMoney(num) {
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

export default function PreHarvestingCard() {
  const { preHarvesting, preRealised } = useHoldings();

  if (!preHarvesting) return null;

  return (
    <div className="bg-gray-900 text-white rounded-xl p-6 w-full">
      <h2 className="text-lg font-semibold mb-4">Pre Harvesting</h2>

      <div className="grid grid-cols-3 text-sm text-gray-400 mb-2">
        <span></span>
        <span className="text-right">Short-term</span>
        <span className="text-right">Long-term</span>
      </div>

      <Row label="Profits" stcg={preHarvesting.stcg.profits} ltcg={preHarvesting.ltcg.profits} />
      <Row label="Losses" stcg={preHarvesting.stcg.losses} ltcg={preHarvesting.ltcg.losses} />
      <Row
        label="Net Capital Gains"
        stcg={preHarvesting.stcg.profits - preHarvesting.stcg.losses}
        ltcg={preHarvesting.ltcg.profits - preHarvesting.ltcg.losses}
      />

      <div className="mt-6 pt-4 border-t border-gray-700">
        <p className="text-sm text-gray-400">Realised Capital Gains</p>
        <p className="text-2xl font-bold">{formatMoney(preRealised)}</p>
      </div>
    </div>
  );
}

function Row({ label, stcg, ltcg }) {
  return (
    <div className="grid grid-cols-3 py-1.5 text-sm">
      <span className="text-gray-300">{label}</span>
      <span className="text-right">{formatMoney(stcg)}</span>
      <span className="text-right">{formatMoney(ltcg)}</span>
    </div>
  );
}