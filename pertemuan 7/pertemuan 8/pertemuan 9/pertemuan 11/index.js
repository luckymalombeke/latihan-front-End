//destructing and module
//1.Destructing array and object
 let numbers=[1,2,3,4,5];
// //Destructuring array
// let num1=numbers[0]
// let num2=numbers[1]
// let num3=numbers[2]
// let num4=numbers[3]
// let num5=numbers[4]
//ES6
// const [num1,num2,num3,num4,num5]=numbers
// console.log(num1,num2,num3,num4,num5);
//destructuring sebagian item array
// const[,num2,num3,,]=numbers
// console.log(num2,num3)
//destructuring dengan rest parameter
// const[num1,...rest]=numbers;
// console.log(num1,rest)
//destructuring object
// const student1={
//     fullname:"John",
//     age:25,
//     status:"active"
// }
// //destructuring sebagian item
// const {age}=student1
// console.log(age)
//destructuring sebagai object
// const{fullname,...rest}=student1
// console.log(student1)
//2.Module
import{student} from './data.js'
console.log(student)
import{saygretings} from './Saygreeting.js'
saygretings();

