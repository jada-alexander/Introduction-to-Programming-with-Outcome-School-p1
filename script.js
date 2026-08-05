console.log("Hello from JS.")
console.log("My first website!");

let a = 10;
let b = 5;
let input = " jada ";
let name = "Jada Alexander ";
let email = "jada.alexander1@my.uwi.edu";
let password = "Student123!";

// Whitespace Removal
function cleanInput(text) {
    return text.trim();
}

console.log(cleanInput(" Hello, hello! "));

// Calculator Function
function add(a, b) {
    return a + b;
}

console.log(add(10, 5));
console.log(add (8, 2));

function substract(a, b) {
    return a - b;
}

console.log(substract(8, 2));

function multiply(a, b) {
    a * b;
}

console.log(multiply(8, 2));

function divide(a, b) {
    a/b;
}

console.log(divide(8, 2));

// Sign-up Form
if (name === "") {
    console.log("Please input full name.");
}
else {
    console.log("Your name is", name, ".");
}

if (email === "") {
    console.log("Please input e-mail address.");
}
else if (!email.includes("@") || !email.includes(".")) {
    console.log("Please include the @ and . within your e-amil address accordingly.");
}
else {
    console.log("Your is e-mail address is", email, ".");
}

if (password.length <= 7) {
    console.log("Please ensure your password is at least 8 characters long.");
}
else {
    console.log("Your password is", password, ".");
    console.log("Please remember your password for future login.");
}

// Name Formatting
function formatName(name) {
    return name.toUpperCase();
}

console.log(formatName("jada"));

// Validating Name
if (cleanInput(input).length > 0) {
    console.log(formatName(input));
}