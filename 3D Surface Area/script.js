function surfaceArea(A) {
    let totalArea = 0;
    const rows = A.length;
    const cols = A[0].length;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (A[i][j] > 0) {

                totalArea += 2;


                totalArea += (i === 0) ? A[i][j] : Math.max(0, A[i][j] - A[i - 1][j]);

                totalArea += (i === rows - 1) ? A[i][j] : Math.max(0, A[i][j] - A[i + 1][j]);
    
                totalArea += (j === 0) ? A[i][j] : Math.max(0, A[i][j] - A[i][j - 1]);
       
                totalArea += (j === cols - 1) ? A[i][j] : Math.max(0, A[i][j] - A[i][j + 1]);
            }
        }
    }

    return totalArea;
}