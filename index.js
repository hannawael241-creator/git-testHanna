//                     ======== (CODES QUESTIONS)  =========

//==========question1============
/*    t x="123";
console.log (x);
x = 123
console.log (7 +x);   */
 

//=========question2============
/* let x= 0;

    if (x==0 || x== null || x=="" ){
        console.log("invalide")  
    }
    else{
        console.log("valid")
    } */

//===========question3==============

/* for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) {
    continue; 
  }
  console.log(i);
} */

//=============question4=============
/* const numbers=[1, 2, 3, 4, 5]
const evenNumbers=numbers.filter(x => x%2==0)
console.log(evenNumbers) */

//==========question5==============
/* const arr=[1, 2, 3]
const arr2=[4, 5, 6]
const finalArr = [...arr, ...arr2];
console.log(finalArr); */

//==========question6=============

/* function getDayOfWeek(num) {
  let day;
  switch (num) {
    case 1:
      day = "Sunday";
      break;
    case 2:
      day = "Monday";
      break;
    case 3:
      day = "Tuesday";
      break;
    case 4:
      day = "Wednesday";
      break;
    case 5:
      day = "Thursday";
      break;
    case 6:
      day = "Friday";
      break;
    case 7:
      day = "Saturday";
      break;
    default:
      day = "Invalid number (choose 1–7)";
  }
  return day;
}
console.log(getDayOfWeek(2)); */

//==========question7============
/* const arr = ["a", "ab", "abc"];
const size = arr.map(x => x.length);

console.log(size);  */

//==========question10==========
//const person={
//    name:"john",
//    age:21
//}
//const values = Object.values(person)
//console.log(values)

/* function formatPerson({ name, age }) {
  return name + " is " + age + " years old";
}
const person = { name: 'John', age: 25 };
console.log(formatPerson(person)); */

//=============question8==========
/* let num = 15;
function division(num){
    if (num % 3 == 0 && num % 5 ==0){
             console.log("Divisble by both");         
    }
    else {
        console.log("not working");
    }
}
division(num); */

//========question 9=============
/* let square = (x) => {
    return  x**2;
}
console.log (square(5)); */

//=========question 11==========
/* function summtion(a,b,c,d,e){
    return a + b + c + d + e;
}
console.log(summtion(1,2,3,4,5)); */

//===========question12============

/* function waitForSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
waitForSuccess().then(message => console.log(message)); */

//=========question13==========

/* function findLargest(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(findLargest([1, 3, 7, 2, 4])); */

//==========question14===========
/* const person={
   name:"john",
    age:30
}
function getKeys(obj){
    return Object.keys(obj)
}
const keys = Object.keys(person);
console.log(getKeys(person)); */

//============question15===========

/* const sentence = "The quick brown fox";
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords(sentence)); */



///                                 ===((ESAY QUESTIONS))===

//1-  Foreach: it define every single data in the array in single line (only in arrays)
//    for...of:  Works on iterables() arrays, strings, maps, sets),You can use break, continue, and return to exit early.


//2) Hoisting: a variable can be declared after it has been used.In other words; 
//             a variable can be used before it has been declared.
//  Temporal Dead Zone (TDZ):  DZ is the time between the start of a block and the point where a variable is declared with let or const
//                              You cannot access the variable before its declaration.

// example:  console.log(y); let y = 10;   >>  // ReferenceError: Cannot access 'y' before initialization


//const z = 20;
//console.log(z); // Works fine after declaration

//3) == : means that the data have the same type ,, ===: means that the data have the value and the same type.

/*  //4) try-catch is used to handle errors in JavaScript so your program doesn’t crash.

try block: Place the code that might throw an error here.
catch block: Runs if an error occurs in the try block. You can access the error object to see what went wrong.

Example
try {
  let result = riskyOperation(); // Might throw an error
  console.log(result);
} catch (error) {
  console.log("Oops! Something went wrong:", error.message);
}
If riskyOperation() throws an error, the program jumps to the catch block instead of crashing.
Why it’s important in async operations

Async operations (like fetching data from a server or reading a file)
 may fail due to network issues or other problems.
 Using try-catch (often with async/await) helps you handle errors gracefully.
*/

//5) Type Conversion: You manually convert a value from one type to another. Example:  Number("123") → 123
//   Type Coercion   :JavaScript automatically converts types for you.     Example:   "123" * 2 → 246