//Caesar Cipher

function caesarCipher(s, k) {
    k = k % 26; 
    let result = '';

    for (let i = 0; i < s.length; i++) {
        let ch = s[i];

        if (ch >= 'a' && ch <= 'z') {

            let code = ((ch.charCodeAt(0) - 97 + k) % 26) + 97;
            result += String.fromCharCode(code);
        } else if (ch >= 'A' && ch <= 'Z') {

            let code = ((ch.charCodeAt(0) - 65 + k) % 26) + 65;
            result += String.fromCharCode(code);
        } else {

            result += ch;
        }
    }

    return result;
}
