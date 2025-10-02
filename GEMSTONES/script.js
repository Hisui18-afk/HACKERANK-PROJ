function gemstones(arr) {

    const firstSet = new Set(arr[0]);
 
    for (let i = 1; i < arr.length; i++) {
        const currentSet = new Set(arr[i]);
        for (const char of firstSet) {
            if (!currentSet.has(char)) {
                firstSet.delete(char);
            }
        }
    }

    return firstSet.size;
}