function permutationEquation(p) {
    const n = p.length;
    const result = new Array(n);
    
    for (let x = 1; x <= n; x++) {
        const firstIndex = p.indexOf(x) + 1; 
        const secondIndex = p.indexOf(firstIndex) + 1; 
        result[x - 1] = secondIndex;
    }
    
    return result;
}