// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively. // TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function sum(par) {
    // typeof check first, then par % 1 === 0 means "no decimal part"
    if (typeof par !== 'number' || par % 1 !== 0) {
        return "The value passed is not a number";
    }
    let count = 0;
    for (let i = 0; i <= par; i++) {
        count += i;
    }
    return count;
} 
console.log(sum(5));      
console.log(sum(0));      
console.log(sum(2.5));    
console.log(sum("5"));    
console.log(sum(NaN));

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
function funnkyMath(a,b,c,d){
    if (a && b && c && d) {
        return (a+b) / (c+d)
    }
    if (a && b && c){
        return a+b+c
    }
    if (a && b ){
        return b-a
    }
}

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (const key in numbers) {
    if (numbers[key] % 2 != 0) {
        oddNumbers.push(numbers[key]);
    }
}

console.log(oddNumbers); 
console.log(oddNumbers);
console.log(numbers);
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
    firstname: "Alex",
    lastname: "Smith",
    age: 20,
    favouriteColour: "blue",
    dreamCar: "Porsche 911"
};


// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "pizza";
// TODO: . Now delete the age property from the object.
delete me.age;

console.log(me);
// quokka add on helped me find things I didnt know was wrong before I ran my code