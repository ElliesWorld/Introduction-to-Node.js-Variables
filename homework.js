let firstName = "Ellie";
let favouriteNumber = 13;
const likesCoding = true;

console.log(`Hi my name is ${firstName}, my favourite number is ${favouriteNumber} and I like to code = ${likesCoding}.`);

//Extra practice
let birthYear = 1985;
let currentYear = 2025;

const age = currentYear - birthYear;

console.log(`My age is almost ${age}`);

//--Advanced--
//Make an array with your 3 favourite foods
const favouriteFoods = ["Tenderloin", "Thai", "Tacos"];

/*Make an object named Students containing: Your name, Your Favourite number, likesCoding,
and the array of foods*/
const student = {
    name: firstName,
    number: favouriteNumber,
    likescoding: likesCoding,
    foods: favouriteFoods
};

//Print the whole object
console.log(student);

//Print one of the properties
console.log(student.name);





