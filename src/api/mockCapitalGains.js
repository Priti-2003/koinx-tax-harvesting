export const fetchCapitalGains = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stcg: { profits: 4049.48, losses: 32127.03 },
        ltcg: { profits: 0, losses: 0 },
      });
    }, 800);
  });
};
