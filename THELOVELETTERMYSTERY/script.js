function theLoveLetterMystery(s) {
    let deletions = 0;
    const n = s.length;
    for (let i = 0; i < Math.floor(n / 2); i++) {
        deletions += Math.abs(s.charCodeAt(i) - s.charCodeAt(n - i - 1));
    }
    return deletions;
}