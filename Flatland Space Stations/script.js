function flatlandSpaceStations(n, c) {

    c.sort((a, b) => a - b);


    let maxDistance = c[0] - 0;


    for (let i = 0; i < c.length - 1; i++) {
        let gap = Math.floor((c[i + 1] - c[i]) / 2);
        if (gap > maxDistance) {
            maxDistance = gap;
        }
    }


    let lastGap = (n - 1) - c[c.length - 1];
    if (lastGap > maxDistance) {
        maxDistance = lastGap;
    }

    return maxDistance;
}
