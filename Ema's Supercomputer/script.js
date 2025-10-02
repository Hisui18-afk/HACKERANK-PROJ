function twoPluses(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    let board = grid.map(r => r.split(""));


    function canPlace(r, c, k) {
        if (board[r][c] !== 'G') return false;
        for (let i = 1; i <= k; i++) {
            if (r - i < 0 || board[r - i][c] !== 'G') return false;
            if (r + i >= rows || board[r + i][c] !== 'G') return false;
            if (c - i < 0 || board[r][c - i] !== 'G') return false;
            if (c + i >= cols || board[r][c + i] !== 'G') return false;
        }
        return true;
    }


    let pluses = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let k = 0;
            while (canPlace(r, c, k)) {
                let cells = new Set();
                cells.add(`${r},${c}`);
                for (let i = 1; i <= k; i++) {
                    cells.add(`${r - i},${c}`);
                    cells.add(`${r + i},${c}`);
                    cells.add(`${r},${c - i}`);
                    cells.add(`${r},${c + i}`);
                }
                pluses.push({ size: 1 + 4 * k, cells });
                k++;
            }
        }
    }

    let maxProduct = 0;
    for (let i = 0; i < pluses.length; i++) {
        for (let j = i + 1; j < pluses.length; j++) {
            let a = pluses[i], b = pluses[j];
            let overlap = false;
            for (let cell of b.cells) {
                if (a.cells.has(cell)) {
                    overlap = true;
                    break;
                }
            }
            if (!overlap) {
                maxProduct = Math.max(maxProduct, a.size * b.size);
            }
        }
    }

    return maxProduct;
}
