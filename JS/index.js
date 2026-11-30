// // console.log("Hey i am durgesh..")
// var age = 25;
// if(true){
//     console.log(age);
// }


// var is only used inside the function if used outside it is globally available 

// Block element shown
// {
// let a = 10;
// console.log(a)
// }
// let can not be redecalared

//  let a = 10;
//  a = "jai";
//  console.log(a)


// Constant variable cannot be changed
// const a = 28;
// console.log(a)

// Variable naming convention
// 1. can be start with Number,_,$ etc
// 2. no space
// 3. Use camel casing
// 4. Name of variabl

// DATA TYPES:
// 1.primitive DT
// 2.Non-primitive DT

// let marks = null;
// console.log(marks)

// BigInt range -(2^53 -1) to (2^53 - 1)

// to check data type we use console.log(typeof(variable_name));

// Operators and conditionals👇

// OPERATORS
// 1.Arthmetic operator(+,-,*,/,%,**)
// 2.Logical (AND && , OR || , NOT !)
// 3.Assignment (+=,-=,/=,*=,%=,**=,=)
// 4.Unary (++,--)[ Post and pre ]
// 5.Comparison (>,<,>=,<=,==,!=)
        // 1)strict equality(===)[comapre value and typeof datatype]
        // 2)loose equality(==)[compares only value]
// 6.Ternary 

// ternary operators
// let age = 25;
// let status1 = (age > 18) ? 'I can vote' : 'I cannot vote';
// console.log(status1)

// CONDITIONALS
// 1.if and if-else
// 2.switch

// let age = 3;
// if (age>=18)
// {
//         console.log("Can Vote !");
// }
// else
// {
//         console.log("Can not vote !");
// }


// LOOPS
// 1.For loop:

// let name = "Durgesh";
// for(let i = 1;i<=10;i++)
// {
//         console.log(name);
// }

// for(let i = 1;i<=5;i++)
// {
//         console.log(i);
// }

// for(let i = 10;i>=1;i--)
// {
//         if(i == 5)
//         {
//                 break;
//         }
//         else
//         {
//                 console.log(i);
//         }
// }

// 2.While Loop
// let name = "Durgesh Singh";
// let i = 0;
// while(i<=5)
// {
//         console.log(name);
//         i++;
// }

// -----------------------------String----------------------------- :

// let firstname = "Durgesh";
// let lastname = 'Singh';
// let name = `Dependre
// Singh`
// console.log((name));

// let firstname = new String("Durgesh singh 9604");
// console.log(firstname);

// Operations performed on strings

// let sub1 = "English";
// let sub2 = "Hindi";
// console.log(sub1.length);
// let answer = `$(sub1)$(sub2)`;
// console.log(answer);
// console.log(sub1.toUpperCase());
// console.log(sub2.toLowerCase());

// let sen = "hello \\kese \\ho \\app";
// let words = sen.split('\\');
// console.log(words);
// console.log(words.join('-'));



// --------------------------FUNCTIONS-------------------------------:
// Function are used to perform a specific task (it is a block of code)


// function sayMyName() //function defination part
// {
//         console.log("Durgesh singh");
// }
// // function use - function call
// sayMyName();

// function printCounting1to100()
// {
//         let i = 1;
//         while(i<=100){
//                 console.log(i);
//                 i++;
//         }
// }
// printCounting1to100()

// function printNumber(num)
// {
//         console.log("Printing number: ",num);
// }
// printNumber(10); // 10 is a argument

// function getavg(num1,num2)
// {
//         console.log("avg: ",(num1+num2)/2);
// }
// getavg(70,3);

// function getsum(a,b,c)
// {
//         let sum = a+b+c;
//         return sum;
// }
// let answer = getsum(10,20,30);
// console.log("Sum: ",answer);

// function getMyName(firstname,lastname)
// {
//         return firstname +" "+lastname;
// }
// let name = getMyName("Durgesh","Singh");
// console.log(name);

// if we use return keyword then no more statment will run.

// Creating Function by storing it 
// let getMultiply = function(a,b)
// {
//         return a*b;
// }
// let ans = getMultiply(2,5);
// console.log(ans)


/*
let name = String(prompt("Enter the name: "));
let age = Number(prompt("Enter the age: "));
console.log("Hello",name,",","You are",age,"years old");
*/

// marks calculator
/*
let m1,m2,m3 = prompt("Enter the marks: ").split(' ').map(Number);
let total = (m1+m2+m3);
let average = (m1+m2+m3)/3;
let percentage = average*0.1;

console.log(total);
console.log(average);
console.log(percentage);
*/

/*
ARRAYs :-
it is a refrence type

let arr = [1,2,3]
then the values such as 1,2,3 are stored in heap 
& arr is stored in stack;

object is the colection of key value pair

*/

// Creating object  in js
/*
let obj = {
        name:"DS",
        "Full Name":"Durgesh Singh",
        greet: function(){
                console.log("Hello jee kaise ho app sab !");
        }
};
console.log(obj);
obj.greet();
console.log(typeof(obj));

let ob2 = obj; //Shallow copy
*/

// ARRAYS
/*
let arr = [1,2,3,4,5];
console.log(arr);

//creation using constructor
let brr = new Array("LOVE",1,true);
console.log(brr);


// ACCESSING the element using index
let arr = ['apple',1,3,'banana'];
console.log(arr[2]);


// using built in fuunctions : 
let arr = ['apple',1,3,'banana'];
console.log(arr);
arr.push("Durgesh");
arr.pop();
arr.shift(); //remove the left moost side value
arr.unshift("Durgesh Singh");//add element in the left most side
arr.push(4);
arr.push(5);
arr.push(6);
//Slicing
console.log(arr.slice(2,4));
//Splice : help to change array content
arr.splice(1,2,'kunal');
console.log(arr);


//Map
let arr1 = [10,20,30,40];
let arr1Sqaure = arr1.map((number) => {
        return number*number;
})
console.log(arr1Sqaure);

//Filter
let arr = [1,2,3,4,5,6,7,8,9,10];
let even_arr = arr.filter((number)=>{
        // if (number%2 == 0)
        // {
        //         return true;
        // }
        // else{
        //         return false;
        // }
        return number%2 == 0;
});
console.log(even_arr);

let arr1 = [1,2,"Durgesh","Singh",null];
let answer = arr1.filter((string) => {
        if ((typeof(string)) === 'string')
        {
                return true;
        }
        else{
                return false;
        }
});
console.log(answer);

// Reduce
let arr2 = [10,20,30,40,50];
let ans = arr2.reduce((a,b) =>{
        return a + b;
},0);
console.log(ans);
*/

// Level - I (question)
// let name = prompt("Enter the name: ");
// let age = Number(prompt("Enter the age: "));
// let marks = parseFloat(prompt("Enter the marks: "));
// console.log("Name: ",name);
// console.log("Age: ",age);
// console.log("Marks: ",marks);

// if (marks >= 50)
// {
//         console.log("-----PASS------");
// }
// else
// {
//         console.log("-----FAIL------");   
// }


// DOM = Document object Model
/*
4 pillars of DOM

1.Selection of an element.
2.Changing HTML.
3.Changing CSS.
4.Event Listener.
*/

// var a = document.querySelector("h1");
// console.log(a);

// changing HTML :
// let b = document.querySelector("h1");
// b.innerHTML="My name id Durgesh"; 

//changing css
// let a = document.querySelector("h1");
// a.style.color="red";
// a.style.backgroundColor="black";

// Event listner
/*
let c = document.querySelector("h1");
// c.innerHTML="Kaise ho app log !";
// c.style.color="yellow";
// c.style.backgroundColor="black";
c.addEventListener("click",function()
{
   c.innerHTML="Changed ";
   c.style.color="red";
   c.style.backgroundColor="black";
});

*/

// function bulbGlow()
// {
//         let Glow = document.getElementById("bulb");
//         Glow.style.backgroundColor="yellow";
// }

//creating above with help of event listner

let glow = document.querySelector("#bulb");
let btn = document.querySelector("button");

let flag = 0;

btn.addEventListener("click",function()
{
        if (flag == 0)
        {
                glow.style.backgroundColor="yellow";
                console.log("Clicked !");
                //changing flag value 0 to 1
                flag = 1;
        }
        else
        {
                glow.style.backgroundColor="transparent";
                console.log("click Again");
                flag = 0;
        }
});