let hindiMarks = 90, englishMarks = 86, mathsMarks = 78

if(hindiMarks>=40 && englishMarks>=40 && mathsMarks>=40){
    let obtainedMarks = hindiMarks+englishMarks+mathsMarks
    let averageMarks = (obtainedMarks/300)*100

    if(averageMarks>=75) console.log("Distinction")
    else if(averageMarks>=60) console.log(" First Division ")
    else if(averageMarks>=50) console.log(" Second Division")
    else console.log("Pass")
}

else console.log("Fail")