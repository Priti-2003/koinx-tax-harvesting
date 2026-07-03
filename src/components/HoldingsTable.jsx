import { useHoldings } from "../context/HoldingsContext";

function formatMoney(num) {
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

export default function HoldingsTable() {
  const { holdings, selectedIds, toggleHolding, toggleAll } = useHoldings();

  const allSelected =
    holdings.length > 0 && selectedIds.length === holdings.length;

  return (
    <div className="bg-gray-900 text-white rounded-xl p-6 mt-6 overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Holdings</h2>
      <table className="w-full text-sm min-w-[600px]">
        <thead>
          <tr className="text-left text-gray-400 border-b border-gray-700">
            <th className="py-2 pr-2">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
              />
            </th>
            <th className="py-2">Asset</th>
            <th className="py-2 text-right">Holdings / Avg Buy</th>
            <th className="py-2 text-right">Current Price</th>
            <th className="py-2 text-right">Short-Term</th>
            <th className="py-2 text-right">Long-Term</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((h) => (
            <tr
              key={h.id}
              className={`border-b border-gray-800 ${selectedIds.includes(h.id) ? "bg-gray-800" : ""}`}
            >
              <td className="py-3 pr-2">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(h.id)}
                  onChange={() => toggleHolding(h.id)}
                />
              </td>
              <td className="py-3">
                <div className="font-medium">{h.coinName}</div>
                <div className="text-gray-400 text-xs">{h.coin}</div>
              </td>
              <td className="py-3 text-right">
                <div>
                  {h.totalHoldings.toLocaleString()} {h.coin}
                </div>
                <div className="text-gray-400 text-xs">
                  {formatMoney(h.averageBuyPrice)}/{h.coin}
                </div>
              </td>
              <td className="py-3 text-right">{formatMoney(h.currentPrice)}</td>
              <td
                className={`py-3 text-right ${h.stcgGain >= 0 ? "text-green-400" : "text-red-400"}`}
              >
                {formatMoney(h.stcgGain)}
              </td>
              <td
                className={`py-3 text-right ${h.ltcgGain >= 0 ? "text-green-400" : "text-red-400"}`}
              >
                {formatMoney(h.ltcgGain)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
