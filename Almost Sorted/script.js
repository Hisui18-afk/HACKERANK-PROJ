function almostSorted(arr) {
    let n = arr.length;
    let sorted = [...arr].sort((a, b) => a - b);


    let l = 0, r = n - 1;
    while (l < n && arr[l] === sorted[l]) l++;
    while (r >= 0 && arr[r] === sorted[r]) r--;

    if (l >= r) {
        console.log("yes");
        return;
    }


    let swapped = [...arr];
    [swapped[l], swapped[r]] = [swapped[r], swapped[l]];
    if (swapped.every((val, idx) => val === sorted[idx])) {
        console.log("yes");
        console.log(`swap ${l + 1} ${r + 1}`);
        return;
    }


    let reversed = [...arr];
    let sub = reversed.slice(l, r + 1).reverse();
    for (let i = l; i <= r; i++) {
        reversed[i] = sub[i - l];
    }
    if (reversed.every((val, idx) => val === sorted[idx])) {
        console.log("yes");
        console.log(`reverse ${l + 1} ${r + 1}`);
        return;
    }

    console.log("no");
}
