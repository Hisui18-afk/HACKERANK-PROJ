function findDigits(n) {
    let count = 0;
    const numStr = n.toString();
    
    for (let char of numStr) {
        let digit = parseInt(char);
        if (digit !== 0 && n % digit === 0) {
            count++;
        }
    }
    
    return count;
}