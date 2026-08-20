let balance = 10000
let withdrawAmount = 3000;


if(withdrawAmount>0 && withdrawAmount<= balance){
    balance = balance - withdrawAmount
    console.log("Withdrawal successful ")
    console.log("Remaining balance: ",balance)
}

else if(withdrawAmount==0) console.log("Please enter the amount greater than zero")

    else console.log("Insuffucient Balance")