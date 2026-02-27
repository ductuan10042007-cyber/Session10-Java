const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};
let sum = 0;
const addPerformanceScore = (player) => {
  console.log("Name: ", player.name);
  console.log("Position: ", player.position);
  console.log("Goals: ", player.goals);
  console.log("Assists: ", player.assists);
  console.log("MatchesPlayed: ", player.matchesPlayed);
  sum = (player.goals + player.assists) / player.matchesPlayed;
  console.log("PerformancePerMatch: ", sum.toFixed(2));
  if (sum >= 1.0) {
    console.log("isKeyPlayer: ", true);
  } else {
    console.log("isKeyPlayer: ", false);
  }
};

addPerformanceScore(player);
