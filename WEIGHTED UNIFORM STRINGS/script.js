function weightedUniformStrings(s, queries) {
    const weights = new Set();
    let currentChar = '';
    let currentCount = 0;

    for (let char of s) {
        if (char === currentChar) {
            currentCount++;
        } else {
            currentChar = char;
            currentCount = 1;
        }
        weights.add((char.charCodeAt(0) - 96) * currentCount);
    }

    return queries.map(query => weights.has(query) ? 'Yes' : 'No');
}