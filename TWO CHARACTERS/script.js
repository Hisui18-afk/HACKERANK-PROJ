// Two characters

function alternate(s) {
    let uniqueChars = [...new Set(s)];
    let maxLen = 0;

  
    for (let i = 0; i < uniqueChars.length; i++) {
        for (let j = i + 1; j < uniqueChars.length; j++) {
            let x = uniqueChars[i];
            let y = uniqueChars[j];

            let filtered = [...s].filter(ch => ch === x || ch === y).join('');

 
            if (isAlternating(filtered)) {
                maxLen = Math.max(maxLen, filtered.length);
            }
        }
    }

    return maxLen;
}
