function formingMagicSquare(s) {
    const allMagicSquares = [
        [8, 1, 6, 3, 5, 7, 4, 9, 2],
        [6, 1, 8, 7, 5, 3, 2, 9, 4],
        [4, 9, 2, 3, 5, 7, 8, 1, 6],
        [2, 9, 4, 7, 5, 3, 6, 1, 8],
        [8, 3, 4, 1, 5, 9, 6, 7, 2],
        [4, 3, 8, 9, 5, 1, 2, 7, 6],
        [6, 7, 2, 1, 5, 9, 8, 3, 4],
        [2, 7, 6, 9, 5, 1, 4, 3, 8]
    ];

    const sFlat = s.flat();
    let minCost = Infinity;

    for (const magicSquare of allMagicSquares) {
        let cost = magicSquare.reduce((accumulatedCost, numValueAtIndexInMagicSquareValueArrayValueAtIndexInSFlat) => accumulatedCost + Math.abs(numValueAtIndexInMagicSquare - sFlat[magicSquare.indexOf(numValueAtIndexInMagicSquare)]),0);
        minCost = Math.min(minCost,cost);
    }

    return minCost;
}