// Task 1: Flexible String Manipulation with Functions
// 1- Create a function called formatFullName that takes two parameters: firstName and lastName. 
// The function should return the full name in the format lastName, firstName.
// 2- Format the firstName and lastName so that the first letter of each is always capatilized.
// 3- Add a condition that checks if either the first or last name is missing. If so, return a string saying “Invalid name input.”


// const formatFullName = (firstName , lastName) => {
//     console.log(firstName, lastName)
   
//     let message = "";

//     if(firstName === ""){
//         message += "First name is required."
//     }
//      if(lastName === ""){
//         message += "Last name is required."
//     }

    

//     // validation if either any of the parameter is absent dont run the if block 
//     if(firstName !== "" && lastName !== ""){
//         let capFirstName = firstName[0].toUpperCase() + firstName.slice(1,firstName.length) ;
//         let capLastName = lastName[0].toUpperCase() + lastName.slice(1,lastName.length) ;
//         return `Welcome! ${capLastName} ${capFirstName}`;
//     }
//       return message;

  
// };

// const firstName = prompt("Enter your firstname?");
// const lastName = prompt("Enter your lastname?");


// const result = formatFullName(firstName, lastName);
// alert(result)

// ================================================================================================ //

// Task 2: Mathematical Operations with Multiple Parameters
// 1- Write a function called calculateTotalCost that takes three parameters: price, quantity, and taxRate.
// 2- The function should calculate the total cost of items, including tax. Use the formula: totalCost = (price * quantity) * (1 + taxRate).
// 3- Ensure that price, quantity, and taxRate are all valid numbers. 
// If any are invalid, return a string: “Invalid input.”


// const calculateTotalCost = (price,quantity,taxRate) => {

//     if(price === undefined|| quantity === undefined|| taxRate === undefined){
//         alert("Invalid input.Refresh to Try again")
//     }

//     let subTotal = price * quantity;
//     let taxAmount =  subTotal * taxRate/100;

//     return subTotal + taxAmount;
// }

// const price = Number(prompt("Enter the product price."));
// const quantity = Number(prompt("Enter the product quantity."))
// const taxRate = Number(prompt("Enter the product taxRate."))


// const result = calculateTotalCost(price,quantity,taxRate);
// alert(`Total : ${result}`);

// ================================================================================================ //


// Task 3: Functions with Conditional Logic
// Write a function called checkEligibility that takes two parameters: age and isEmployed. 
// The function should check if a person is eligible for a program based on the following rules:
// If the person is over 18 and employed, they are eligible.
// If the person is over 18 but unemployed, they are conditionally eligible.
// If the person is 18 or younger, they are not eligible.
// Return an appropriate string message for each scenario.

// const checkEligibility = (age ,isEmployed ) => {

//     if(age > 18 && isEmployed){
//         alert("Your are eligible")
//     }else if(age > 18 && !isEmployed ){
//         alert('You are conditionally eligible');
//     }else if(age <= 18){
//         alert('You are not eligible');
//     }

// }

// const age = Number(prompt("Enter your age?"));
// const userInput = prompt("Are you employed.Type 'true' or 'false'");
// const isTrue = (userInput?.toLowerCase() === "true");

// let result = checkEligibility(age, isTrue);
// alert(result);

// ================================================================================================ //

// Task 4
// Refactor the calculateTotalCost function from Task 2 
// to include an optional discount parameter. 
// If the discount is provided, the function should subtract the discount 
// from the total cost before applying tax.
// If no discount is provided, calculate the total cost as before.

const calculateTotalCost = (price,quantity,taxRate , discount = 0) => {

    if(price === undefined|| quantity === undefined|| taxRate === undefined){
        alert("Invalid input.Refresh to Try again")
    }

    let subTotal = (price * quantity) - discount;
    
    let taxAmount =  subTotal * taxRate/100;

    return subTotal + taxAmount;
}

const price = Number(prompt("Enter the product price."));
const quantity = Number(prompt("Enter the product quantity."))
const discount = Number(prompt("Enter discount.if any."))
const taxRate = Number(prompt("Enter the product taxRate."))


const result = calculateTotalCost(price,quantity,taxRate, discount);
alert(`Total : ${result}`);