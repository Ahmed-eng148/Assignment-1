//Q1 : 

let string = "123";
let Num =Number(string);
console.log(Num + 7 );
///////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Q2 :
let Age = 20;
if ( Age > 21 ) 
{
console.log("Pass");
} 
else {
  console.log("Invalid" );

}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q3:
let x = 0;
for (x=0 ; x < 10 ; x++)
{
if (x % 2 != 0) {
  console.log(x);
}
// 

}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q4:
let numbers = [1, 2 ,3 ,4, 5 ,6 ,7 ,8, 9 ,10]
let result = numbers.filter((ele, index)=>{
  // console.log({ele, index });
  return ele % 2!= 0})
  console.log(result);
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q5 :
let data  = [1 , 2 , 3];
console.log(data.concat([4 , 5 ,6]));
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  Q6:
let day = 6;
switch (day) {
case 1:
  console.log("Sunday");
  break;

case 2 :
  console.log("Monday");
  break;

  case 3 : 
  console.log("tuesday");
  break;

case 4: 
  console.log("wendnesday");
  break;

case 5 :
    console.log("thursday");
    break;

case 6:
  console.log("friday");
      break;

case 7:
  console.log("saturday");
    break;
  
  default:
    console.log("Invalid Number");
    
    break;
}
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q7:
let data = ["a","ab","abc"]
let result = data.map((ele , index)=>
{
  console.log({ele, index});
  return ele.length;

})
console.log(result);
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  Q8:
function checkVisiblity(n1)
{
if( n1 % 3 == 0 && n1 % 5 == 0 )
{
  console.log("the number is divisible by both");
}
else {
  console.log(" the number cannot be divisible by both ");
  
}

}
console.log(checkVisiblity(15));
console.log(checkVisiblity(145));
console.log(checkVisiblity(135));
console.log(checkVisiblity(7));
console.log(checkVisiblity(5.5));
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q9:
function square ( n1 )
{
return result= n1**2  
console.log(result);
}
console.log(square(5));
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

Q10:
function dest ({ name , age })
{

  return `${name}is ${age} years old  `
}
let person =
{
name: "Ahmed ",
age : 21
}
console.log(dest(person));
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

Q11:
function sum ( n1 , n2 ,n3 )
{
let result = n1 + n2 +n3  ;
return n1 + n2 + n3 
}
console.log(sum(4,6 ,7 ));
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 Q12 :
 function myPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

myPromise().then((message) => {
  console.log(message);
});
////////////////////////////////////////////////////////////////////////////////////////////////////
Q13:

let array =[1, 3, 7, 2, 4]
let largest =array[0];
for (let i = 0 ; i < array.length; i++)
{
if (array[i] > largest)
{
largest = array[i]
}

}
console.log(largest);
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

Q14:
function getKeys(obj) {
  return Object.keys(obj);
}

const person = {
  name: "John",
  age: 30
};

console.log(getKeys(person));
/////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q15:
function splitWords(str) {
  return str.split(" ");
}

let text = "The quick brown fox";

console.log(splitWords(text));
//////////////////////////////////////////////////////////////////////////////////////////////////////////