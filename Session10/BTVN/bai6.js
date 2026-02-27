const players = [
  { name: "Messi", goals: 25, assists: 15, matches: 34, yellowCards: 2 },
  { name: "Ronaldo", goals: 30, assists: 10, matches: 38, yellowCards: 4 },
  { name: "Neymar", goals: 18, assists: 20, matches: 32, yellowCards: 3 },
  { name: "De Bruyne", goals: 8, assists: 25, matches: 35, yellowCards: 1 },
  { name: "Kante", goals: 2, assists: 5, matches: 36, yellowCards: 0 },
  { name: "Van Dijk", goals: 5, assists: 3, matches: 33, yellowCards: 2 },
  { name: "Alisson", goals: 0, assists: 1, matches: 37, yellowCards: 0 }
];

function generateRankingReport(minMatches, players) {

    let list = players.filter(function(p) {
        return p.matches >= minMatches;
    });

    list = list.map(function(p) {
        let performance = (p.goals + p.assists) / p.matches;
        performance = Number(performance.toFixed(2));

        let efficiency = performance - (p.yellowCards / p.matches) * 10;
        efficiency = Number(efficiency.toFixed(2));

        p.performanceScore = performance;
        p.efficiencyScore = efficiency;

        return p;
    });

    list.sort(function(a, b) {
        return b.efficiencyScore - a.efficiencyScore;
    });

    console.log("XẾP HẠNG ĐỘI BÓNG\n");

    for (let i = 0; i < list.length; i++) {
        let p = list[i];
        console.log(
            (i + 1) + ". " + p.name +
            " - Efficiency: " + p.efficiencyScore +
            " | Performance: " + p.performanceScore +
            " | Goals: " + p.goals
        );
    }

    console.log("\nTổng số cầu thủ xếp hạng: " + list.length);

    console.log("Cầu thủ xuất sắc nhất: " + list[0].name);

    let sum = 0;
    for (let i = 0; i < 3 && i < list.length; i++) {
        sum += list[i].efficiencyScore;
    }

    let avg = (sum / 3).toFixed(2);
    console.log("Trung bình efficiency top 3: " + avg);
}

generateRankingReport(30, players);