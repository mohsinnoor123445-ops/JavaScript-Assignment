// Q1: Product information setup

let itemTitle = "Laptop Pro";
let itemCost = 999.99;
let available = true;

console.log("Item:", itemTitle);
console.log("Cost:", itemCost);
console.log("In Stock:", available);

// Q2: Number calculations

let modResult = 27 % 4;
console.log("27 ko 4 se divide karne par remainder:", modResult);

let powerValue = Math.pow(12, 2);
console.log("12 ka square:", powerValue);

let counter = 8;
counter += 1;
console.log("Increment ke baad value:", counter);

let total = 15;
total = total - 2;
console.log("2 minus karne ke baad:", total);

// Q3: Name formatting (Proper Case)

let fname = "alex";
let lname = "SMITH";

let completeName = `${fname} ${lname}`;

let formattedName = completeName
  .toLowerCase()
  .split(" ")
  .map(word => word[0].toUpperCase() + word.slice(1))
  .join(" ");

console.log("Formatted Name:", formattedName);
console.log("Name Length:", formattedName.length);

// Q4: Weather check using conditions

let temp = 25;

if (temp > 30) {
    console.log("Aaj bohot garmi hai");
} else if (temp >= 20 && temp <= 30) {
    console.log("Mausam theek hai");
} else {
    console.log("Thand hai");
}

// Q5: Logical & comparison checks

console.log("Strict equality check:", 15 === "15");
console.log("Range check:", 20 > 15 && 20 < 25);
console.log("OR condition result:", 10 !== 10 || 5 > 3);

// Q6: Basic array operations

let shades = ["red", "green", "blue"];

shades.push("yellow");        
shades.shift();               
shades.splice(1, 0, "purple");

console.log("Updated colors:", shades);
console.log("Total colors:", shades.length);

// Q7: Array splice practice

let fruitBasket = ["apple", "banana", "cherry", "date", "elderberry"];

fruitBasket.splice(2, 1);

fruitBasket.splice(2, 1, "dragonfruit");

let extractedFruits = fruitBasket.splice(1, 3);

console.log("Bache hue fruits:", fruitBasket);
console.log("Nikale gaye fruits:", extractedFruits);

//Question 8: for Loop - Number Sequence

let totalSum = 0;

for (let number = 1; number <= 10; number++) {

    
    if (number === 5) {
        continue;
    }
    
    if (number === 8) {
        break;
    }
    console.log("Printed number:", number);
    totalSum += number;
}

console.log("Sum of printed numbers:", totalSum);

//Question 9: Nested for Loop - Pattern

let stars = "";

for (let row = 1; row <= 5; row++) {

    stars += "*";

    console.log(stars);
}

//Question 10: String Methods - Search and Extract

let text = "The quick brown fox jumps over the lazy dog";

let foxPosition = text.indexOf("fox");
console.log('"fox" is at position:', foxPosition);

let brownFox = text.slice(10, 19); 
console.log('Extracted substring:', brownFox);

let hasDog = text.includes("dog");
console.log('Contains "dog"?', hasDog);

let charAt10 = text.charAt(10);
console.log('Character at position 10:', charAt10);

//Question 11: String Replacement

let sentence = "I love JavaScript and JavaScript is awesome";

let replaceFirst = sentence.replace("JavaScript", "coding");
console.log("After replacing first 'JavaScript':", replaceFirst);

let replaceAll = sentence.replace(/JavaScript/g, "JS");
console.log("After replacing all 'JavaScript':", replaceAll);

let replaceAwesome = sentence.replace("awesome", "AWESOME");
console.log("After making 'awesome' uppercase:", replaceAwesome);

//Question 12: Number Rounding and Formatting

let num = 123.456789;

let roundTwoDecimals = num.toFixed(2);
console.log("Rounded to 2 decimal places:", roundTwoDecimals);

let nearestInt = Math.round(num);
console.log("Rounded to nearest integer:", nearestInt);

let floorValue = Math.floor(num);
console.log("Floor value:", floorValue);

let ceilValue = Math.ceil(num);
console.log("Ceiling value:", ceilValue);

let fourDecimals = num.toFixed(4);
console.log("Formatted to 4 decimal places:", fourDecimals);

//Question 13: Random Number Generation

let randomInt = Math.floor(Math.random() * 100) + 1;
console.log("Random integer (1-100):", randomInt);

let randomDecimal = Math.random().toFixed(3);
console.log("Random decimal (0-1) with 3 decimals:", randomDecimal);

let min = 50;
let max = 75;
let randomBetween = Math.floor(Math.random() * (max - min + 1)) + min;
console.log("Random number (50-75):", randomBetween);

//Question 14: Type Conversion

let strNum = "123";
let numFromStr = Number(strNum);
console.log('"123" converted to number:', numFromStr);

let strDecimal = "45.67";
let floatNum = parseFloat(strDecimal);
console.log('"45.67" converted to float:', floatNum);

let numberVal = 789;
let strFromNum = numberVal.toString();
console.log('789 converted to string:', strFromNum);

let boolStr = "true";
let boolVal = Boolean(boolStr === "true"); 
console.log('"true" converted to boolean:', boolVal);
console.log('Type after conversion:', typeof boolVal);

//Question 15: Date and Time Operations

let currentDate = new Date();
console.log("Current Date object:", currentDate);

let year = currentDate.getFullYear();
let month = currentDate.getMonth(); 
let day = currentDate.getDate();
console.log(`Year: ${year}, Month: ${month}, Day: ${day}`);

let hours24 = currentDate.getHours();
console.log("Current hour (24-hour format):", hours24);

let formattedDate = `${year}-${(month + 1).toString().padStart(2,'0')}-${day.toString().padStart(2,'0')}`;
console.log("Formatted date (YYYY-MM-DD):", formattedDate);

let specificDate = new Date(2024, 11, 25); 
console.log("Specific date object:", specificDate);

//Question 16: Function - Basic Calculator

function calculate(num1, num2, operator) {
    switch(operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 === 0) {
                return "Error: Division by zero";
            }
            return num1 / num2;
        default:
            return "Invalid operator";
    }
}

//Question 17: Function - Local vs Global Variables

// Global variable
let globalCounter = 0;

function incrementCounter() {
    // this is local to the function
    let globalCounter = 0; 
    globalCounter++;
    console.log("Local counter inside function:", globalCounter);


    window.globalCounter = window.globalCounter + 1 || globalCounter; 
}


incrementCounter();
incrementCounter();

console.log("Global counter after function calls:", globalCounter);

//Question 18: switch Statement - Day of Week

function getDayName(dayNumber) {
    let dayName;
    
    switch(dayNumber) {
        case 0:
            dayName = "Sunday";
            break;
        case 1:
            dayName = "Monday";
            break;
        case 2:
            dayName = "Tuesday";
            break;
        case 3:
            dayName = "Wednesday";
            break;
        case 4:
            dayName = "Thursday";
            break;
        case 5:
            dayName = "Friday";
            break;
        case 6:
            dayName = "Saturday";
            break;
        default:
            dayName = "Invalid day number";
    }
    
    return dayName;
}

//Question 19: while Loop - Countdown

let count = 10;
while (count > 0) {
    console.log("Countdown:", count);
    count--;
}
console.log("Blast off! 🚀");

let nume = 5;
let factorial = 1;
let i = 1;

while (i <= nume) {
    factorial *= i;
    i++;
}

console.log("Factorial of 5:", factorial);

//Question 20: do...while Loop - User Input Simulation

let enteredPassword = "";
let attempts = 0;
const correctPassword = "secret123";
const maxAttempts = 5;

do {
    attempts++;
    
    enteredPassword = (attempts === 3) ? "secret123" : "wrong"; 
    
    console.log(`Attempt ${attempts}: Entered password = "${enteredPassword}"`);
    
    if (enteredPassword === correctPassword) {
        console.log("Access granted!");
        break;
    }
    
} while (attempts < maxAttempts);

if (enteredPassword !== correctPassword) {
    console.log("Maximum attempts reached. Access denied!");
}

//Question 21: Array Methods with for Loop

let numbers = [12, 45, 78, 23, 56, 89, 34];

let maxValue = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > maxValue) {
        maxValue = numbers[i];
    }
}
console.log("Maximum value:", maxValue);

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
let average = sum / numbers.length;
console.log("Average value:", average);

let greaterThan50 = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        greaterThan50.push(numbers[i]);
    }
}
console.log("Numbers greater than 50:", greaterThan50);

let reversed = [];
for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
}
console.log("Reversed array:", reversed);

//Question 22: Event Handling Simulation

function handleClick() {
   
    let inputField = document.getElementById("username");
    let username = inputField.value.trim(); // remove extra spaces

    if (username === "") {
        alert("Please enter your name!");
        return;
    }

    let greetingPara = document.getElementById("greeting");
    greetingPara.textContent = `Welcome, ${username}!`;

    inputField.value = "";
}

//Question 23: Form Validation Function

function validateForm(email, password) {
    
    if (!email.includes("@")) {
        console.log("Error: Email must contain '@'");
        return false;
    }

    if (password.length < 8) {
        console.log("Error: Password must be at least 8 characters");
        return false;
    }
    
    console.log("Form is valid ");
    return true;
}

//Question 24: Temperature Converter

function convertTemperature(temp, unit) {
    let converted;

    if (unit === "C" || unit === "c") {
       
        converted = (temp * 9/5) + 32;
        console.log(`${temp}°C = ${converted.toFixed(1)}°F`);
    } else if (unit === "F" || unit === "f") {
     
        converted = (temp - 32) * 5/9;
        console.log(`${temp}°F = ${converted.toFixed(1)}°C`);
    } else {
        return "Invalid unit! Use 'C' or 'F'.";
    }

    return converted.toFixed(1);
}

// Question 25: Shopping Cart Array Operations

let cart = [];

function addItem(name, price) {
    cart.push({ name: name, price: price });
    console.log(`${name} added to cart at $${price}`);
}

function removeItem(name) {
    let index = cart.findIndex(item => item.name === name);
    if (index !== -1) {
        let removed = cart.splice(index, 1);
        console.log(`${removed[0].name} removed from cart`);
    } else {
        console.log(`${name} not found in cart`);
    }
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
    let discounted = total * (1 - percent / 100);
    return discounted.toFixed(2);
}

function listItems() {
    let names = cart.map(item => item.name);
    return names;
}










