function repeatedString(s, n) {
    const fullRepeats = Math.floor(n / s.length);
    const remainder = n % s.length;
    const totalAs = (s.match(/a/g) || []).length * fullRepeats + (s.slice(0, remainder).match(/a/g) || []).length;
    return totalAs;
}