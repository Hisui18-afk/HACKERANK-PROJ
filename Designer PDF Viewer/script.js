function designerPdfViewer(h, word) {
    let alphabet = 'abcdefghijklmnopqrstuvwxyz';
    let maxHeight = 0;
    for (let char of word) {
        let index = alphabet.indexOf(char);
        if (h[index] > maxHeight) {
            maxHeight = h[index];
        }
    }
    return maxHeight * word.length;
}