const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
    },
  },
];

const generatePlayerSeasonReport = (playerName, teamHistory) => {
  const findPlayer = teamHistory.find((player) => player.name === playerName);

  const totalMatches = Object.values(findPlayer.seasons).reduce(
    (total, show) => total + show.matches,
    0,
  );
  const totalGoals = Object.values(findPlayer.seasons).reduce(
    (total, show) => total + show.goals,
    0,
  );
  const totalAssists = Object.values(findPlayer.seasons).reduce(
    (total, show) => total + show.assists,
    0,
  );
  const totalCard = Object.values(findPlayer.seasons).reduce(
    (total, show) => total + show.yellowCards,
    0,
  );

  const averageGoalsPerMatch = (totalGoals / totalMatches).toFixed(2);

  const averageAssistsPerMatch = (totalAssists / totalMatches).toFixed(2);

  let bestSeason = {
    season: "",
    goals: 0,
    assists: 0,
  };

  Object.entries(findPlayer.seasons).forEach(([season, stats]) => {
    if (stats.goals > bestSeason.goals) {
      bestSeason = {
        season: season,
        goals: stats.goals,
        assists: stats.assists,
      };
    } else {
      bestSeason;
    }
  });
  if (findPlayer) {
    console.log("Name: ", findPlayer.name);
    console.log("Position: ", findPlayer.position);
    console.log("Nationality: ", findPlayer.nationality);
    console.log(`careerStats: {
        totalMatches: ${totalMatches}
        totalGoals: ${totalGoals}
        totalAssists: ${totalAssists}
        totalYellowCards: ${totalCard}
        averageGoalsPerMatch: ${averageGoalsPerMatch}
        averageAssistsPerMatch: ${averageAssistsPerMatch}
        }`);
    console.log("bestSeason:");
    console.log("season: ", bestSeason.season);
    console.log("goals: ", bestSeason.goals);
    console.log("assists: ", bestSeason.assists);
  } else {
    console.log(`Không tìm thấy cầu thủ ${playerName}`);
  }
};

generatePlayerSeasonReport("Ronaldo", teamHistory);
