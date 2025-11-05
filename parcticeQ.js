// Function 1: Celsius to Fahrenheit
function celsiusToFahrenheit() {
    let c = parseFloat(prompt("Enter temperature in Celsius:"));
    let f = (c * 9/5) + 32;
    document.getElementById("result").innerHTML = c + "°C = " + f + "°F";
}

// Function 2: Even or Odd
function checkEvenOdd() {
    let n = parseInt(prompt("Enter a number:"));
    let result = (n % 2 === 0) ? "Even" : "Odd";
    document.getElementById("result").innerHTML = n + " is " + result;
}

// Function 3: Square and Cube
function squareCube() {
    let n = parseInt(prompt("Enter a number:"));
    let sq = n * n;
    let cube = n * n * n;
    document.getElementById("result").innerHTML = "Square = " + sq + ", Cube = " + cube;
}

// Function 4: Largest of Two Numbers
function largestOfTwo() {
    let a = parseFloat(prompt("Enter first number:"));
    let b = parseFloat(prompt("Enter second number:"));
    let largest = (a > b) ? a : b;
    document.getElementById("result").innerHTML = "Largest = " + largest;
}

// Function 5: Distance Between Two Points
function distanceBetweenPoints() {
    let x1 = parseFloat(prompt("Enter x1:"));
    let y1 = parseFloat(prompt("Enter y1:"));
    let x2 = parseFloat(prompt("Enter x2:"));
    let y2 = parseFloat(prompt("Enter y2:"));

    let dist = Math.sqrt((x2 - x1)*2 + (y2 - y1)*2);
    document.getElementById("result").innerHTML = "Distance = " + dist.toFixed(2);
}

// Function 6: Positive, Negative, or Zero
function checkNumberSign() {
    let n = parseFloat(prompt("Enter a number:"));
    let result;
    if (n > 0) result = "Positive";
    else if (n < 0) result = "Negative";
    else result = "Zero";
    document.getElementById("result").innerHTML = n + " is " + result;
}

// Function 7: Valid Triangle or Not
function validTriangle() {
    let a = parseFloat(prompt("Enter side a:"));
    let b = parseFloat(prompt("Enter side b:"));
    let c = parseFloat(prompt("Enter side c:"));

    if (a + b > c && a + c > b && b + c > a) {
        document.getElementById("result").innerHTML = "Valid Triangle ✅";
    } else {
        document.getElementById("result").innerHTML = "Not a Valid Triangle ❌";
    }
}

// Function 8: Right-Angled Triangle or Not
function rightAngledTriangle() {
    let a = parseFloat(prompt("Enter side a:"));
    let b = parseFloat(prompt("Enter side b:"));
    let c = parseFloat(prompt("Enter side c (hypotenuse):"));

    if (Math.abs((a*a + b*b) - (c*c)) < 0.0001) {
        document.getElementById("result").innerHTML = "Right-Angled Triangle ✅";
    } else {
        document.getElementById("result").innerHTML = "Not Right-Angled ❌";
    }
}

// Function 9: Quadratic Roots Nature
function quadraticRoots() {
    let a = parseFloat(prompt("Enter coefficient a:"));
    let b = parseFloat(prompt("Enter coefficient b:"));
    let c = parseFloat(prompt("Enter coefficient c:"));

    let D = b*b - 4*a*c;
    let nature;
    if (D > 0) nature = "Real and Distinct Roots";
    else if (D === 0) nature = "Real and Equal Roots";
    else nature = "Imaginary Roots";

    document.getElementById("result").innerHTML = "Discriminant = " + D + " → " + nature;
}