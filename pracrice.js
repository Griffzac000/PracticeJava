/*
WEB U1B1 + U1B2 Practice
Strings + Numbers (NO functions)
*/

console.log("\n=== PART A: Variables + typeof ===\n");


StringfirstName = "Zachai";
StringlastName = "Griffin";
StringgradeLevel = "11";

console.log("firstName:", firstName, "| type:", typeof firstName);
console.log("lastName:", lastName, "| type:", typeof lastName);
console.log("gradeLevel:", gradeLevel, "| type:", typeof gradeLevel);



// Example output style (you can match this format):
// firstName: Nick | type: string


console.log("\n=== PART B: Building strings ===\n");


let fullName = firstName + " " + lastName;
let userName = (firstName[0] + lastName).toLowerCase();
// - first letter of firstName + lastName
// - all lowercase
// Example: "narmstrong"

console.log("Full Name: ", fullName);
console.log("Username: " + userName);

// Helpful hints (not required):
// - firstName[0]
// - .toLowerCase()


console.log("\n=== PART C: String skills ===\n");


// Example: "Nick-Armstrong"
console.log(fullName.length);
console.log(fullName.toUpperCase());
console.log(fullName[fullName.length - 1]);
console.log(fullName.includes(" "));
console.log(fullName.replace(" ", "-"));

console.log("\n=== PART D: Numbers + math ===\n");

// Scenario: You run a tiny school store.
// You sold some items and need totals.

let pencilsSold = 17;
let pencilPrice = 0.25;
let notebooksSold = 6;
let notebookPrice = 2.5;
let subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice);
let taxRate = 0.07;
let taxAmount = subtotal * taxRate;
let total = subtotal + taxAmount;
console.log("Subtotal: $" + subtotal.toFixed(2));
console.log("Tax: $" + taxAmount.toFixed(2));
console.log("Total: $" + total.toFixed(2));


console.log("\n=== PART E: Converting strings to numbers ===\n");

// Scenario: Data came in as strings (like form inputs)
const inputA = "12";
const inputB = "5.5";

const inputA = "12";
const inputB = "5.5";
let numA = Number(inputA);
let numB = Number(inputB);
console.log("numA + numB =", numA + numB);
console.log("inputA + inputB =", inputA + inputB);
console.log("typeof inputA:", typeof inputA);
console.log("typeof numA:", typeof numA);
console.log("Rounded numB:", Math.round(numB));
console.log("Math.floor(numB):", Math.floor(numB));
console.log("Math.ceil(numB):", Math.ceil(numB));