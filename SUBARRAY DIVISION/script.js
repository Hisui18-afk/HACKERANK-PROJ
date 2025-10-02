function birthday(s, d, m) {
    let count = 0;
    for (let i = 0; i <= s.length - m; i++) {
        const subarray = s.slice(i, i + m);
        const sum = subarray.reduce((a, b) => a + b, 0);
        if (sum === d) {
            count++;
        }
    }
    return count;
}