function separateNumbers(s) {
    const n = s.length;

    for (let length = 1; length <= Math.floor(n / 2); length++) {
        let firstNum = BigInt(s.slice(0, length));
        let currentNum = firstNum;
        let index = length;

        while (index < n) {
            currentNum += BigInt(1);
            const nextNumStr = currentNum.toString();
            if (s.startsWith(nextNumStr, index)) {
                index += nextNumStr.length;
            } else {
                break;
            }
        }

        if (index === n) {
            console.log("YES " + firstNum.toString());
            return;
        }
    }

    console.log("NO");
}

