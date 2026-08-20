let bill;
let unitConsumed = 250

if(unitConsumed<=100) bill = usage*5;
else if(unitConsumed<=200) bill = (100*5)+(unitConsumed-100)*7
else bill = (100*5)+(100*7)+(unitConsumed-200)*10

console.log(bill)