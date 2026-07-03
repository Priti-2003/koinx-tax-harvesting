// Net gains = profits - losses (for STCG or LTCG)
export function getNetGains({ profits, losses }) {
  return profits - losses;
}

// Realised Capital Gains = Net STCG + Net LTCG
export function getRealisedGains(capitalGains) {
  const netStcg = getNetGains(capitalGains.stcg);
  const netLtcg = getNetGains(capitalGains.ltcg);
  return netStcg + netLtcg;
}

// Recalculate gains based on selected holdings
export function calculateFromSelectedHoldings(holdings, selectedIds) {
  let stcg = { profits: 0, losses: 0 };
  let ltcg = { profits: 0, losses: 0 };

  holdings.forEach((holding) => {
    if (!selectedIds.includes(holding.id)) return;

    if (holding.stcgGain > 0) {
      stcg.profits += holding.stcgGain;
    } else {
      stcg.losses += Math.abs(holding.stcgGain);
    }

    if (holding.ltcgGain > 0) {
      ltcg.profits += holding.ltcgGain;
    } else {
      ltcg.losses += Math.abs(holding.ltcgGain);
    }
  });

  return { stcg, ltcg };
}
