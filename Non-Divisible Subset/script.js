function nonDivisibleSubset(k, S) {
    let remainderCount = new Array(k).fill(0);

 
    for (let num of S) {
        remainderCount[num % k]++;
    }

    let count = 0;


    if (remainderCount[0] > 0) {
        count++;
    }

    for (let r = 1; r <= Math.floor(k / 2); r++) {
        if (r === k - r) {
            
            count++;
        } else {
            count += Math.max(remainderCount[r], remainderCount[k - r]);
        }
    }

    return count;
}