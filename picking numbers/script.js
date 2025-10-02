function pickingNumbers(a) {
    let numSet = new Set(a);
    let maxCount = 0;

    numSet.forEach(num => {
        let count = a.filter(x => x === num || x === num + 1).length;
        if (count > maxCount) {
            maxCount = count;
        }
    });

    return maxCount;
}