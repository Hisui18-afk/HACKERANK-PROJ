function serviceLane(n, cases, width) {
    let results = [];

    for (let i = 0; i < cases.length; i++) {
        let [start, end] = cases[i];

        let minWidth = Math.min(...width.slice(start, end + 1));
        results.push(minWidth);
    }

    return results;
}