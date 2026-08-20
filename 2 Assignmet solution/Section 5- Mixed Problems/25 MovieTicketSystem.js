let age = 25;
let ticket = 3;
let ticketPrice;

if(age<=12) ticketPrice = 100*ticket
else if(age<=59) ticketPrice = 200*ticket
else ticketPrice = 120*ticket

console.log("Age: ",age);
console.log("Tickets: ",ticket)
console.log("Total Price: ₹",ticketPrice)