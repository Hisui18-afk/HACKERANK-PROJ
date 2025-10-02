CAESAR CIPHER

Exp.
In this problem, I had to shift every letter of the string by k positions in the alphabet. First, I made sure that k was within 0–25 by taking k % 26, because shifting by 26 just brings you back to the same letter. Then I looped through every character in the string. If the character was a lowercase letter, I used its ASCII code, subtracted 97 (the code for 'a'), added the shift k, and used modulo 26 to wrap it around the alphabet. Then I converted it back to a character and added it to the result. I did the same thing for uppercase letters, but with 65 as the starting point ('A'). If the character wasn’t a letter, I just kept it the same and added it to the result. In the end, I returned the final string with all letters shifted.


