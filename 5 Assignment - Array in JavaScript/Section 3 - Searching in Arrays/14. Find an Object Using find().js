let user = [
    {
        name : "sonu",
        age : 19
    },
    {
        name : "gonu",
        age : 34
    },
    {
        name : "rahul",
        age : 44
    }
]

let userRahul = user.find((userName)=>{
    return userName.name === "rahul"
})

console.log(userRahul)