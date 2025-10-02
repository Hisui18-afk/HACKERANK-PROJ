function plusminus(arr) {
    let positiveCount = 0;
    let negativeCount = 0;
    let zeroCount = 0;
    const totalCount = arr.length;

    for (let i = 0; i < totalCount; i++) {
        if (arr[i] > 0) {
            positiveCount++;
        } else if (arr[i] < 0) {
            negativeCount++;
        } else {
            zeroCount++;
        }
    }

    console.log((positiveCount / totalCount).toFixed(6));
    console.log((negativeCount / totalCount).toFixed(6));
    console.log((zeroCount / totalCount).toFixed(6));
}