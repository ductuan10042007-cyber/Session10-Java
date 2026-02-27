const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];
const analyzeSalary = (minYears, teamPlayers) => {
  const findYearPlayer = teamPlayers.filter(
    (player) => player.years >= minYears,
  );

  const totalSalary = findYearPlayer.reduce(
    (sum, player) => sum + player.salary,
    0,
  );

  const maxSalary = findYearPlayer.reduce((max, player) =>
    player.salary > max.salary ? player : max,
  );

  const minSalary = findYearPlayer.reduce((min, player) =>
    player.salary < min.salary ? player : min,
  );

  return { totalSalary, maxSalary, minSalary };
};
const printPlayer = analyzeSalary(10, players);

console.log("totalSalary: ", printPlayer.totalSalary);
console.log("highestPaid: ", printPlayer.maxSalary);
console.log("lowestPaid: ", printPlayer.minSalary);
