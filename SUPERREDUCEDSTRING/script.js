function superReducedString(s) {
    let stack = [];


    for (let i = 0; i < s.length; i++) {
        let ch = s[i];


        if (stack.length > 0 && stack[stack.length - 1] === ch) {
            stack.pop(); 
        } else {
            stack.push(ch); 
        }
    }


    if (stack.length === 0) {
        return "Empty String";
    } else {
        return stack.join("");
    }
}