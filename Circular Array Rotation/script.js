function circularArrayRotation(a, k, queries) {
    const n = a.length;
    const rotatedArray = new Array(n);
    
    for (let i = 0; i < n; i++) {
        rotatedArray[(i + k) % n] = a[i];
    }
    
    return queries.map(query => rotatedArray[query]);
}