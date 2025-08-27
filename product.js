// let sum = 0;

// for(let i=1; i<=100; i++){
//     sum= sum+i; // sum 0 +1
    
// }
// console.log(sum);

// let name="zahid";
// let size = 0;
// for( let man of name){
//     size++;
//     console.log(man);
    
// }
// console.log(size);


// let student = {
//     name : "sakil",
//     age : 20,
//     cgpa : 7.19,
//     isPass : true
// }

// for( let zahid in student){
//     console.log( zahid ,":",student[zahid]);
// }

// for(i=1; i<=100; i++)
// {
//     if(i%2 !==0)
//     {
//         console.log("even number:",i)
//     }
//     else{
//         console.log("game end");
//     }
// }

let CompNumber =Math.floor(Math.random()*5);

let userNumber = prompt("Guess the Correct Number :");


while(userNumber != CompNumber){
    userNumber = prompt("This is Wrong number: guess again");
    
}
console.log("Congratulation");




// let zahid =Math.floor(Math.random()*5+1);
// console.log(zahid);