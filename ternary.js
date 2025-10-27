const prompt= require ('prompt-sync')();
//#1

let temp= parseInt(prompt("Enter the tempurture in ferinhieght: "));
let ans = temp>90 ? "It is warmer than usual" : "It is a normal temperature";
console.log(ans);

//#2

let discounteligibilty= parseInt(prompt("Enter the Price:  "));
let ans2 = discounteligibilty>=100 ? "10% discount" : "No discount";
console.log(ans2);

//#3

let price= parseInt(prompt("Enter your age: "));
let ans3 = price>=12 ? "Your ticket is $15" : "Your ticket is $8";
console.log(ans3);

//#4
let dayOfWeek=prompt("Enter the first intial of the day of the week: ");
let ans4 = dayOfWeek==="m" || dayOfWeek==="t" || dayOfWeek==="w" || dayOfWeek==="f" ? "It's a weekday" : "It's the weekend";
console.log(ans4);

//#5

let age= parseInt(prompt("Enter your age: "));
let ans5 = age<12 ? "child" : age<20? "Teen" : age<60 ? "Adult": "senior";
console.log(ans5);
