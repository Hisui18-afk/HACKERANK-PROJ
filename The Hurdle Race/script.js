function hurdleRace(k, height) {
    let maxHurdle = Math.max(...height);
    return maxHurdle > k ? maxHurdle - k : 0;
}