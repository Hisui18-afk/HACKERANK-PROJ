function migratoryBirds(arr) {
    const frequency = {};
    for (const bird of arr) {
        frequency[bird] = (frequency[bird] || 0) + 1;
    }
    let maxCount = 0;
    let result = null;
    for (const bird in frequency) {
        if (frequency[bird] > maxCount || (frequency[bird] === maxCount && bird < result)) {
            maxCount = frequency[bird];
            result = bird;
        }
    }
    return parseInt(result);
}