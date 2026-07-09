// Question no:1
// Create three variables: productName (string with value "Laptop"), price (number with value 999.99), and inStock
//  (boolean with value true). Console.log all three variables in a single statement
// answer 1:

let productName = "Laptop";
let price = 999.99;
let inStock = true;

console.log(productName, price, inStock);

// Question no:2
// Calculate and display:

// The remainder when 27 is divided by 4
// The square of 12 (using exponentiation operator **)
// The result of incrementing 8 by 1 using the ++ operator
// The result of decrementing 15 by 2 using the -= operator  
//  answer 2:
 
let remainder = 27%4;
let square =12**2;
let incrementVal=8;
incrementVal++;
let decrementVal=15;
decrementVal-=2;
console.log(remainder, square, incrementVal, decrementVal);
 
//Question no:3
// Create two string variables: firstName = "alex" and lastName = "SMITH". Concatenate them with a space, then convert the result to proper case (first letter uppercase, 
//     rest lowercase). Also find the total length of the full name
// answer 3:

let firstName="alex";
let lastName="SMITH";
let fullName=firstName+" "+lastName;
fullName=fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase();
console.log(fullName, "length: " + fullName.length);

// Question no:4
// Write an if-else statement that checks a temperature variable. If temperature is above 30, console.log "Hot day". If between 20 and 30 (inclusive),
//  console.log "Pleasant day". Otherwise, console.log "Cold day". Test with temperature = 25.
// answer 4:

let temperature = 25;

if (temperature > 30) {
    console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
    console.log("Pleasant day");
} else {
    console.log("Cold day");
}

// Question no:5
// Create three comparison operations: Check if 15 is strictly equal to "15" Check if 20 is greater than 15 AND less than 25 Check if 
// 10 is not equal to 10 OR 5 is greater than 3
// answer 5:
let StrictEqual=15==="15";
let SecondComparison=20>15 && 20<25;
let NotEqual=10!=10 || 5>3;
console.log(StrictEqual, SecondComparison, NotEqual);

// Question no:6
// Create an array colors with values ["red", "green", "blue"]. Then:

// Add "yellow" to the end
// Remove the first element
// Insert "purple" at index 1
// Console.log the final array and its length
// answer 6:

let colors = ["red", "green", "blue"];
colors.push("yellow");
colors.shift();
colors.splice(1, 0, "purple");
console.log(colors, "length:" + colors.length);

// Question no:7
// Start with array fruits = ["apple", "banana", "cherry", "date", "elderberry"]. Use splice() to:

// Remove "cherry"
// Replace "date" with "dragonfruit"
// Extract the middle 3 elements into a new array
 
let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
fruits.splice(2, 1); // Remove "cherry"
fruits.splice(3, 1, "dragonfruit"); // Replace "date" with "dragonfruit"
let middleElements = fruits.slice(1, 4); // Extract the middle 3 elements
console.log(fruits);
console.log(middleElements);
console.log(fruits, "length:" + fruits.length);





// Question no:8
// Write a for loop that prints numbers from 1 to 10, but skips number 5 using continue
// , and stops at 8 using break. Also calculate the sum of all printed numbers.

let sum=0;
for(i=1;i<=10;i++){
    if(i===5){
        continue;
    }
    if(i===8){
        break;
    }
   
    sum+=i;
    console.log(i);

console.log("Sum =", sum);}

// Question no:9
// Write nested for loops to create this pattern:

// *
// **
// ***
// ****
// *****

for (let i = 1; i <= 5; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}

//Question:10
// Given text = "The quick brown fox jumps over the lazy dog":

// Find the position of "fox"
// Extract "brown fox" using substring/slice
// Check if the text contains "dog"
// Get the character at position 10

let text="The quick brown fox jumps over the lazy dog";
console.log(text.indexOf('fox'));
console.log(text.slice(10,19));
console.log(text.includes("dog"));
console.log(text.charAt(10));

// Question 11: 
// Given sentence = "I love JavaScript and JavaScript is awesome":

// Replace the first "JavaScript" with "coding"
// Replace ALL "JavaScript" with "JS"
// Replace "awesome" with uppercase "AWESOME"

let sentence="I love JavaScript and JavaScript is awesome";
console.log(sentence.replace("JavaScript", "coding"));
console.log(sentence.replaceAll("JavaScript", "JS"));
console.log(sentence.replace("awesome", "AWESOME").toUpperCase());

// Question 12: 
// Given num = 123.456789:

// Round to 2 decimal places
// Round to nearest integer
// Get the floor value
// Get the ceiling value
// Format to show exactly 4 decimal places iska jawab do or isko explain karo

let num = 123.456789;
console.log(num.toFixed(2));
console.log(Math.round(num));
console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(num.toFixed(4));


// Question 13: 
// Generate:

// A random integer between 1 and 100 (inclusive)
// A random decimal between 0 and 1 with 3 decimal places
// A random number between 50 and 75 (inclusive)
console.log(Math.floor(Math.random() * (100 - 1 + 1)) + 1);
console.log(Math.random().toFixed(3));
console.log(Math.floor(Math.random() * (75 - 50 + 1)) + 50);

// Queston:14
// Convert string "123" to number
// Convert string "45.67" to decimal (float)
// Convert number 789 to string
// Check the type of "true" after converting to boolean
console.log(Number("123"));
console.log(parseFloat("45.67"));
console.log(String(789));
console.log(typeof Boolean("true"));

// Question 15: 
// Create a Date object for the current time and:

// Extract the year, month (0-11), and day
// Get the hours in 24-hour format
// Format it as "YYYY-MM-DD"
// Create a specific date for December 25, 2024

let currentDate = new Date();
let year = currentDate.getFullYear();
let month = currentDate.getMonth();
let day = currentDate.getDate();
console.log("Year:", year);
console.log("Month:", month);
console.log("Day:", day);
let hours = currentDate.getHours();
console.log("Hours (24-hour):", hours);
let specificDate = new Date(2024, 11, 25);
let formattedDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
console.log("Formatted Date:", formattedDate);
console.log("Specific Date:", specificDate);

// Question 16
// Write a function calculate that takes two numbers and an operator (+, -, *, /) as parameters and 
// returns the result. Handle division by zero by returning
// "Error: Division by zero". iska jawab or isko explainkaro
let  num1=+prompt("Enter first number:");
let  num2=+prompt("Enter second number:");
let operator=prompt("Enter operator (+, -, *, /):");

function calculate(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } 
    else if (operator === "-") {
        return num1 - num2;
    } 
    else if (operator === "*") {
        return num1 * num2;
    } 
    else if (operator === "/") {
        if (num2 === 0) {
            return "Error: Division by zero";
        }
        return num1 / num2;
    } 
    else {
        return "Invalid operator";
    }
}
console.log(calculate(Number(num1), Number(num2), operator));

// Question 17: 
// Create a global variable globalCounter = 0. Write a function incrementCounter that declares a local variable with the same name and increments it, while also incrementing the global variable. 
// Show the difference after calling the function twice.


var globalCounter = 0;

function incrementCounter() {
   
    var globalCounter = 0;


    globalCounter++;


    window.globalCounter++;

    console.log("Local Counter:", globalCounter);
    console.log("Global Counter:", window.globalCounter);
}

incrementCounter();
incrementCounter();

console.log("Final Global Counter:", globalCounter);


let day2 = parseInt(prompt("Enter a day number (0-6):"));

switch (day2) {
    case 0:
        console.log("Sunday");
        break;

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    default:
        console.log("Invalid day number");
}

// Question 19:
// Write a while loop that starts at 10 and counts down to 1, printing each number. 
// Then print "Blast off!". Also calculate the factorial of 5 using a while loop.
let countdown=10;
while (countdown >= 1) {
    console.log(countdown);
    countdown--;
}
console.log("Blast off!");

let factorial=1
let numFact=5;
while(numFact>=1){
    factorial=factorial*numFact;
    numFact--;

}
console.log("factorial:" ,factorial);



// Question 20: do...while Loop - User Input Simulation

let enteredPassword = "";
let attempts = 0;
 
do {
   
    attempts++;
    console.log("Attempt:", attempts);

  
    if (attempts === 5) {
        enteredPassword = "secret123";
    }

} while (enteredPassword !== "secret123" && attempts < 5);

if (enteredPassword === "secret123") {
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}

// Question 21: Array Methods with for Loop
// Given numbers = [12, 45, 78, 23, 56, 89, 34]:

// Use a for loop to find the maximum value
// Use a for loop to calculate the average
// Create a new array with only numbers greater than 50
// Reverse the array without using reverse() method

let numbers = [12, 45, 78, 23, 56, 89, 34];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}

console.log("Maximum Value:", max);
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

let average = sum / numbers.length;

console.log("Average:", average);
let greaterThan50 = [];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        greaterThan50.push(numbers[i]);
    }
}

console.log(greaterThan50);
let reversed = [];

for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
}

console.log(reversed);

// Question 22: Event Handling Simulation
// Create a function handleClick that:

// Gets a value from an input field with id "username"
// Checks if it's empty and shows an alert if so
// Otherwise, displays "Welcome, [username]!" in a paragraph with id "greeting"
// Resets the input field after greeting
function handleClick() {
    // Input field ki value lena
    let username = document.getElementById("username").value;

    // Check karna ke input empty to nahi
    if (username === "") {
        alert("Please enter your username!");
    } else {
        // Greeting display karna
        document.getElementById("greeting").innerText = "Welcome, " + username + "!";

        // Input field ko reset karna
        document.getElementById("username").value = "";
    }
}
Question:23
// Write a function validateForm that:

// Takes email and password as parameters
// Returns true if email contains "@" and password length ≥ 8
// Otherwise returns false with specific error messages
// Test with multiple test cases


function validateForm(email, password) {

    // Email validation
    if (!email.includes("@")) {
        console.log("Error: Email must contain '@'");
        return false;
    }

    // Password validation
    if (password.length < 8) {
        console.log("Error: Password must be at least 8 characters long.");
        return false;
    }

    return true;
}


console.log(validateForm("ali@gmail.com", "abc12345"));   
console.log(validateForm("aligmail.com", "abc12345"));    
console.log(validateForm("ali@gmail.com", "abc12"));      
console.log(validateForm("aligmail.com", "abc12"));    

// Question:24
// Create a function convertTemperature that:

// Takes a temperature and a unit ("C" or "F") as parameters
// Converts Celsius to Fahrenheit: (C × 9/5) + 32
// Converts Fahrenheit to Celsius: (F - 32) × 5/9
// Returns the converted value with 1 decimal place

function convertTemperature(temp, unit) {

    if (unit === "C") {
        // Celsius to Fahrenheit
        return ((temp * 9 / 5) + 32).toFixed(1);

    } else if (unit === "F") {
        // Fahrenheit to Celsius
        return ((temp - 32) * 5 / 9).toFixed(1);

    } else {
        return "Invalid Unit";
    }
}


console.log(convertTemperature(25, "C"));  
console.log(convertTemperature(98.6, "F")); 
console.log(convertTemperature(0, "C"));   
console.log(convertTemperature(32, "F"));   
console.log(convertTemperature(50, "X"));  


// Question 25: Shopping Cart Array Operations
// Create an array cart = [] and write these functions:

// addItem(name, price): Adds item object to cart
// removeItem(name): Removes item by name
// calculateTotal(): Returns sum of all item prices
// applyDiscount(percent): Applies discount to total
// listItems(): Returns array of just item names


let cart = [];


function addItem(name, price) {
    cart.push({ name: name, price: price });
}


function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
}


function calculateTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }

    return total;
}


function applyDiscount(percent) {
    let total = calculateTotal();
    let discount = total * (percent / 100);
    return total - discount;
}


function listItems() {
    let names = [];

    for (let i = 0; i < cart.length; i++) {
        names.push(cart[i].name);
    }

    return names;
}

// Test
addItem("Shoes", 5000);
addItem("Shirt", 2000);
addItem("Watch", 3000);

console.log(cart);

console.log("Total:", calculateTotal());

console.log("After 10% Discount:", applyDiscount(10));

console.log("Items:", listItems());

removeItem("Shirt");

console.log("Updated Cart:", cart);
console.log("Updated Total:", calculateTotal());