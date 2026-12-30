//Find the Length of the Last Word
let s = "Hello World";

// 1. Split the string into an array
let words = s.split(" ");

// 2. Find the last word
let lastWord = words[words.length - 1];

// 3. Calculate the length
let length = lastWord.length;

console.log("Length of last word:", length);
