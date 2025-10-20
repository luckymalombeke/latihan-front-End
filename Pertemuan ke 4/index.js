//javascript function
//A.Declaration function
function greetings()
{
 console.log("hello world");
}
greetings()//call function
// bisa dirubah sebelum function di deklarasi karena menggunakan function hoisting
//cara 2. Function expression
let greetings2 = function(){
    console.log ("hello world")
}
greetings2()
//function with input(parameter & argument)
// and output (return value)
//cara 1
function  greetings3(FullName){
    return "hello" + FullName
}

let name= greetings3("John doe")
console.log (name)
//cara 2
const greetings4= function(fullname){
    return "hello" + fullname
}
let thename= greetings4("anjay")
console.log(thename)
 //global local variable,block scope
let x =10 //local variable function 
 console.log(x)//10
  function func1(){
    let y =20
    console.log(x)//10//local block variable
    console.log(y)//20
    if (true){
        console.log(x)
        console.log(y)
    }
  }
  //mini exercise
  //modifikasi mini exercise sebelumnya
  //dengan menggunakan fungsi function dimana fungsi tersebut memiliki input dan output 
  // berat dan tinggi sebagai input dan  BMI sebagai output
  function calculateBMI(berat,tinggi){
    let bmi = berat / (tinggi * tinggi)
    return  hasil = bmi > 25 ?" BMI kamu adalah "+ bmi + "overweight":" BMI kamu adalah "+ bmi + "  normal"
  }
  let hasil_BMI =calculateBMI(90,1.72)
  console.log(hasil_BMI)

