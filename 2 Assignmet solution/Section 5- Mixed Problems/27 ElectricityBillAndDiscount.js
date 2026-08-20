let electricityConsumedInUnits = 300
let OriginalBill;
let discount;
let originalBill;

if(electricityConsumedInUnits<=100) originalBill = 5*electricityConsumedInUnits

else if(electricityConsumedInUnits<=200) originalBill = 5*100 + (electricityConsumedInUnits-100)*7

else originalBill = 5*100 + 7*100 + (electricityConsumedInUnits-200)*10 

if(originalBill>=2000) {
    discount = originalBill*(10/100)
    FinalBill = originalBill - discount
}
else {
    discount = 0
    FinalBill = originalBill - discount
}


console.log("Units: ",electricityConsumedInUnits)
console.log("Original Bill", originalBill)
console.log("Discount", discount)
console.log("Final Bill", FinalBill)