function encryption(s) {
    const length = s.length;
    const cols = Math.ceil(Math.sqrt(length));
    const rows = Math.ceil(length / cols);
    const grid = Array.from({ length: rows }, () => Array(cols).fill(''));
    
    for (let i = 0; i < length; i++) {
        grid[Math.floor(i / cols)][i % cols] = s[i];
    }
    
    const encryptedWords = [];
    for (let c = 0; c < cols; c++) {
        let word = '';
        for (let r = 0; r < rows; r++) {
            if (grid[r][c]) {
                word += grid[r][c];
            }
        }
        encryptedWords.push(word);
    }
    
    return encryptedWords.join(' ');
}