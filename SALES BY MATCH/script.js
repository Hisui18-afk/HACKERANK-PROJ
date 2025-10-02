function sockMerchant(n, ar) {
    const colorCount = {};
    let pairs = 0;

    for (let i = 0; i < n; i++) {
        const color = ar[i];
        if (colorCount[color]) {
            colorCount[color]++;
        } else {
            colorCount[color] = 1;
        }
    }

    for (const count of Object.values(colorCount)) {
        pairs += Math.floor(count / 2);
    }

    return pairs;
}