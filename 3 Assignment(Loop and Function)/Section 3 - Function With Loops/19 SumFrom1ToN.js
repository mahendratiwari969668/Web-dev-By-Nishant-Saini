function sumNumbers(n){
    for(let i=1;i<=n;i++){
        sum += i;
    }
    return sum;
}

let sum = 0;

console.log(sumNumbers(5))