export const fetchHoldings = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          coin: "WBTC",
          coinName: "Wrapped Bitcoin",
          totalHoldings: 2218.81,
          averageBuyPrice: 92980.19,
          currentPrice: 104390,
          stcgGain: 2531000,
          ltcgGain: 0,
        },
        {
          id: 2,
          coin: "BTC",
          coinName: "Bitcoin",
          totalHoldings: 1184.12,
          averageBuyPrice: 93072.64,
          currentPrice: 104250,
          stcgGain: 1324000,
          ltcgGain: 0,
        },
        {
          id: 3,
          coin: "ETH",
          coinName: "Ethereum",
          totalHoldings: 20028.05,
          averageBuyPrice: 3367.78,
          currentPrice: 2531.06,
          stcgGain: -1676000,
          ltcgGain: 0,
        },
      ]);
    }, 800);
  });
};
