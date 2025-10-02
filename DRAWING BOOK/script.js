function pageCount(n, p) {
    let fromFront = Math.floor(p / 2);
    let fromBack = Math.floor(n / 2) - fromFront;
    return Math.min(fromFront, fromBack);
}