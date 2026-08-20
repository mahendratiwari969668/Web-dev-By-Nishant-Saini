let salary = 10000
let bonus;
let yearOfExperience = 15;
let originalSalary;
let finalSalary;
if(yearOfExperience>=10) {
    bonus = salary*(20/100);
    finalSalary = salary+ bonus
}
else if(yearOfExperience>=5){
    bonus = salary*(10/100);
    finalSalary = salary + bonus
}
else if(yearOfExperience>=2){
    bonus = salary*(5/100);
    finalSalary = salary + bonus
}
else {
    bonus = 0;
    finalSalary = salary + bonus
}

console.log("Original Salary = ", salary)
console.log("Bonus = ", bonus);
console.log("Final Salary = ", finalSalary)
