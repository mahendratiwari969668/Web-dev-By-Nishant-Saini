const Burger = 150
const Pizza = 250;
const Pasta = 180;
const Sandwich = 120;

let customerChoice = 2
let quantity = 3;

switch(customerChoice){
    case 1:
        console.log("Total : ",Burger*quantity)
        break;
    case 2:
        console.log("Total : ",Pizza*quantity)
        break;
    case 3:
        console.log("Total : ",Pasta*quantity)
        break;
    case 4:
        console.log("Total : ",Sandwich*quantity)
        break;
}

