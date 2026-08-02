// brr = [1,2,3,4,5,6,];
// let sum = 0;
//  brr.forEach((ele,i,brr) => {
//     console.log(ele,i,brr);
//     sum +=ele+i;
//  });
//  console.log(sum)




// let names = users.map((user) =>{
//    return user.name
// })

// console.log(names)


// let age = users.map((u) =>{
//    return u.age
// })

// console.log(age)

// let updated  = users.map((user) =>{
//    return {
//      name:"sweajal",age: 20, university: "techno", 
//    }
// })
// console.log(updated)



// let uni= updated.map((u) =>{

//    return u


// })
// console.log(uni)// user handling






users =[{name:"sweajal",age: 20,department:"biotechnology"},{name:"akash" , age: 21, department:"ee"},{name:"anup",age: 22,department:"ece"}]
let dep =users.map((u)=>{
   return u.department

})
console.log(dep)