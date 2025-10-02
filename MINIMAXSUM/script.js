function MinimaxSum(arr) {
    const totalSum = arr.reduce((acc, val) => acc + val, 0);
    const minSum = totalSum - Math.max(...arr);
    const maxSum = totalSum - Math.min(...arr);
    console.log(minSum + " " + maxSum);
}