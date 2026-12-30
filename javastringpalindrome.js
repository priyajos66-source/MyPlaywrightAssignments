//1. Program to Reverse a String
function reverseString(str) {

    // 1. Convert string into characters
    let char = str.split("");

    // 2. Declare an empty string
    let reverse = "";

    // 3. Loop through the characters in reverse direction
    for (let i = char.length - 1; i >= 0; i--) {

        // 4. Concatenate the characters
        reverse = reverse + char[i];
    }

    // 5. Return the reversed string
    return reverse;
}

// Function calls
console.log(reverseString("my"));
console.log(reverseString("name"));
console.log(reverseString("is priya"));

//2. Program to Check Whether a String Is a Palindrome

function isPalindrome(str) {

    // 1. Declare an empty string
    let reverse = "";

    // 2. Convert string into characters
    let char = str.split("");

    // 3. Loop through the string in reverse direction
    for (let i = char.length - 1; i >= 0; i--) {

        reverse = reverse + char[i];
    }

    // 4. Compare original and reversed strings
    if (str === reverse) {
        return true;
    }
    else {
        return false;
    }
}

// Test the function with different strings
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("level"));
console.log(isPalindrome("world"));
console.log(isPalindrome("racecar"));