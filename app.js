//_____________ Q-01 Display current Date and time ____________//

function showDateTime() {
    var now = new Date();
    alert("Current Date and Time: " + now);
}
showDateTime()

//__________ Q-02 greet user full name ________________//

function greetUser (firstName, lastName) {
    var fullName = firstName + " " + lastName;
    alert("Hello, " + fullName + "!")
}
greetUser("M Ali","Shabir");

//________________ Q-03 Add two number input by user____________//
function addNumbers() {
    var num1 = +prompt("Enter first number:");
    var num2 = +prompt("Enter second number:")
    var sum = num1 + num2;
    return sum;
}
alert("Sum: " + addNumbers());

//_______________ Q-04 Simple calculator____________________//

function calculator(num1, num2, operator) {
    if (operator === "+") return num1 + num2;
    if (operator === "-") return num1 - num2;
    if (operator === "*") return num1 * num2;
    if (operator === "/")return num1 / num2;
    return "Invalid operator";
}
alert(calculator(10, 5, "/"))

//___________________ Q-05 Write a functon that squares its argument________________//

function square(num) {
    return num * num;
}
alert("Square: " + square(5));

//______________ Q-06 Compute factorial of a number ___________________//

function factorial(n) {
    var result = 1;
    for (var i = 1; i <=n; i++){
        result *= i;
    }
    return result;
}
alert("factorial: " + factorial(5));

//________________________Q-07 Display counting from start to end _____________//

function counting(start, end){
    for (var i = start; i <=end; i++) {
        document.write(i + "<br>");
    }
}
counting(1, 100);

//__________________ Q-08 Compute hypotenuse using nested function ___________//

function calculateHypotenus(base, 
perpendicular) {
    function  calculateSquare(num) {
        return num * num
    }
    var hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
    return hypotenuse
}
alert("Hypotenus: " + calculateHypotenus(3, 4));

//____________________ Q-09 Area of rectangle _________________//

function area(width, hight) {
    return width * hight;
}
alert("Area (values): " + area(10, 5));
var w = 7;
var h = 4;
alert("Area (variables): " + area(w, h));

//___________________ Q-10 Palindrome checker ______________//

function isPalindrome(str) {
    var reversed = str.split('').reverse().join('');
    return str === reversed ;
}
alert(isPalindrome("madam"));

//______________ Q-11 Captalize letter of each word ________________//

function CaptalizeWords(str) {
    var words = str.split(" ");
    for (var i = 0; i < words.lenth; i++) {
        words[i] = words[i] [0] .toUpperCase() + words[i] .slice(1);
    }
    return words.join(" ");
}
alert(CaptalizeWords("the quick brown fox"));

//______________ Q-12 Find the longest word _________________//

function longestWord(str) {
    var words = str.split(" ")
    var longest = words[0];
    for (var i = 1; i < words.lenth; i++) {
        if (words[i].lenth > longest.lenth) {
            longest = words[i];
        }
    }
    return longest;
}
alert("Longest Word: " + longestWord("Web Development Tutorial"));

//__________________ Q-13 Count occurance of letter ______________________//
 
