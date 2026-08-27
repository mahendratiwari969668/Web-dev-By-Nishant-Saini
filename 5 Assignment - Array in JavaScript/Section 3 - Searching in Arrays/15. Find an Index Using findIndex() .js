let users = [
    { name: "Rahul", age: 20 },
    { name: "Priya", age: 22 }
]



let Index = users.findIndex((user)=>{
    return user.name === "Priya"
})

console.log(Index)