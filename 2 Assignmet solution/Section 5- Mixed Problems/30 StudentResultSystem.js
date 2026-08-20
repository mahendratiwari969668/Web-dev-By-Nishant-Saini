let studentName = "Mahendra Tiwari"
let rollNumber = 101
let mathMarks = 85
let scienceMarks = 78
let englishMarks = 92
let totalMarks = 300
let Grade;
let result;

let obtainedMarks = mathMarks + scienceMarks + englishMarks
let percentage = (obtainedMarks/totalMarks)*100

if(mathMarks<=40 && scienceMarks<=40 && englishMarks<=40) {
    Grade = "Fail"
    result = "Fail"
}
else{
    result = "Pass"
    if(obtainedMarks>=90) Grade = "A"
    else if(obtainedMarks>=80) Grade = "B"
    else if(obtainedMarks>=70) Grade = "C"
    else if(obtainedMarks>=60) Grade = "D"
    else if(obtainedMarks>=40) Grade = "E"
}

console.log("------------------------------")
console.log("     STUDENT RESULT")
console.log("------------------------------")

console.log("Name       :", studentName)
console.log("Roll No    :", rollNumber)
console.log("Maths      :", mathMarks)
console.log("Science    :", scienceMarks)
console.log("English    :", englishMarks)
console.log("Total      :", obtainedMarks)
console.log("Percentage :", percentage+"%")
console.log("Grade      :", Grade)
console.log("Result     :", result)
