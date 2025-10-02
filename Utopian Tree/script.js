function utopianTree(n) {
    let height = 1;
    for (let i = 0; i < n; i++) {
        if (i % 2 === 0) {
            height *= 2; // Spring: double the height
        } else {
            height += 1; // Summer: increase height by 1
        }
    }
    return height;
}