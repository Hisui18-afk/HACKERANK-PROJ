function getTotalX(a, b) {
    const lcm = (x, y) => {
        const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
        return (x * y) / gcd(x, y);
    };

    const gcd = (x, y) => {
        while (y) {
            [x, y] = [y, x % y];
        }
        return x;
    };

    const lcmA = a.reduce((acc, val) => lcm(acc, val), 1);
    const gcdB = b.reduce((acc, val) => gcd(acc, val), b[0]);

    let count = 0;
    for (let multiple = lcmA; multiple <= gcdB; multiple += lcmA) {
        if (gcdB % multiple === 0) {
            count++;
        }
    }
    return count;
}