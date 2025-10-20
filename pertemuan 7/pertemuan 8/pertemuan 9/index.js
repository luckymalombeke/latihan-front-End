//rest parameter and spread operator
//function tanpa rest parameter
// const funct1 =(param1,param2,param3)=>{
//     (console.log(param1,param2,param3))
//     const arr=[param1,param2,param3]
//     console.log(arr)
//     let hasil = 0;
//     arr.forEach((item)=>(hasil+=item));
//     console.log(hasil)

// };
// funct1(1,2,3,4,5);
//dengan rest parameter
// const funct1=(...rest)=>{
//     let hasil =0
//     rest.forEach((item)=>(hasil+=item))
//     console.log(hasil)
// }
// funct1(1,2,3,4,5,6,7,8,19);
//2.Spread operator
const numbers=[1,2,3,4,5];
console.log(...numbers)
//kegunaan spread operator pada array
//1.Duplikasi array
numbers.push(6)
const numbers2=[...numbers]
console.log(numbers2

)
//2.Mengabungkan array
let arr1=[1,2,3];
let arr2=[4,5,6];
let arr3=[7,8,9];
let combinearr1=[...arr1,...arr2,...arr3]
console.log(combinearr1)
//kegunaan spread operator pada object
//1.Duplikasi Object
const student1={
    first_name :"john",
    status:"active"
}
const student2={...student1,address:"bitung"}
console.log(student2)
//2.menggabungkan object
const obj1={a:1,b:2}
const obj2= {c:3,d:4}
const combineearr2={...obj1,...obj2}
console.log(combineearr2)
