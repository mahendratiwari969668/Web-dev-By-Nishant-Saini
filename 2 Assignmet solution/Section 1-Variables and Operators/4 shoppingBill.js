let productPrice = 100;
let quantity = 10;

let bill = productPrice * quantity;

let discount = bill * 10 / 100;

let finalBill = bill - discount;

console.log("Original bill = ", bill);
console.log("Discount amount = ", discount);
console.log("Final bill = ", finalBill);