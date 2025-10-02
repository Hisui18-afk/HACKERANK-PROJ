function funnyString(s) {
    const n = s.length;
    for (let i = 1; i < n; i++) {
        if (Math.abs(s.charCodeAt(i) - s.charCodeAt(i - 1)) !== Math.abs(s.charCodeAt(n - i) - s.charCodeAt(n - i - 1))) {
            return "Not Funny";
        }
    }
    return "Funny";
}