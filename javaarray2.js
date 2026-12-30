//Write JavaScript programs using different array methods instead of loops.

//1)Use push() to add elements into an array

let chocolate = ["Dairy Milk", "KitKat", "5 Star", "Munch"];

console.log("Original Array:", chocolate);

// 1. push() - Add an element at the end
chocolate.push("Perk");
console.log("After push():", chocolate);

// 2. pop() - Remove the last element
chocolate.pop();
console.log("After pop():", chocolate);

// 3. shift() - Remove the first element
chocolate.shift();
console.log("After shift():", chocolate);

// 4. unshift() - Add an element at the beginning
chocolate.unshift("Milky Bar");
console.log("After unshift():", chocolate);

// 5. includes() - Check whether an element exists
console.log("Is KitKat available?", chocolate.includes("KitKat"));

// 6. indexOf() - Find the position of an element
console.log("Index of KitKat:", chocolate.indexOf("KitKat"));

// 7. join() - Convert array into a string
console.log("Joined Array:", chocolate.join(", "));

// 8. reverse() - Reverse the array
console.log("Reversed Array:", chocolate.reverse());

// 9. sort() - Sort the array alphabetically
console.log("Sorted Array:", chocolate.sort());