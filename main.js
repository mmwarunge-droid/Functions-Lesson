//Functions =>Reusable block of code

//semantics
//parameters =>readonly input variables that can be used within the function
//Arguments => input values proided to function parameters

//ways of creating functions

//1.Function Declaration ->
function add(a, b){
    const sum = a + b;
    console.log(`The sum of ${a} and ${b} is ${sum}`);
    return sum;
}
add(2, 9); //function call or invoke
add(5, 15);
let thirty_three = add(11, 22);
console.log("This thirty three thing: ", thirty_three);

