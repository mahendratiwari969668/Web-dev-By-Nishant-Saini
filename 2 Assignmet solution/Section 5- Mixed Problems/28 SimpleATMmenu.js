let balance = 4000
let depositeMoney = 1000
let withdrawMoney = 2000
let exit = "Goodbye"

let menu = 1

switch(menu){
    case 1:
        console.log("Your current balance is",balance)
        break;
    case 2:
        balance = balance + depositeMoney;
        break;
    case 3:
        balance = balance - withdrawMoney;
        break;
    case 4:
        console.log(exit)
        break;
    default:
        console.log("Invalid choice")
        break;
}