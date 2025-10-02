function climbingLeaderboard(ranked, player) {
    let uniqueRanks = [...new Set(ranked)];
    let results = [];
    let rankIndex = uniqueRanks.length - 1;

    for (let score of player) {
        while (rankIndex >= 0 && score >= uniqueRanks[rankIndex]) {
            rankIndex--;
        }
        results.push(rankIndex + 2);
    }

    return results;
}