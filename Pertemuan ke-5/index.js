// IIFE (Immediately invoked function expression)
// IIFE(self executing anonymous function)
// (function(){
//     console.log("anjayy")

// })();
// // IIFE with parameter and argument
// (function(fullme){
//     console.log("anjayy"+ fullme)

// })("lucky");
// Callback Function
// fungsi yang menggunakan fungsi sebagai argumen
// fungsi yang menggunakan parameter harus memiliki wadah untuk di simpan
// let hasil= (function(berat,tinggi){
//     let bmi = berat / (tinggi * tinggi)
//     return  result = bmi > 25 ?" BMI kamu adalah "+ bmi + "overweight":" BMI kamu adalah "+ bmi + "  normal"
    

// })(66,172);
// console.log(hasil)
function greetings(callback){
    callback();

}
//callback functioon harus adalah bersifat anonymous
greetings(function(){
    console.log("ayam lebak ku suka")

})
// callback function dengan return value ddn parameter

function greetings(callback){
    let result = callback("john");
    
    return result;

}
//callback functioon harus adalah bersifat anonymous
let output2 =greetings(function(fullname){
    
    return "ayam lebak ku suka suka "+ fullname

})
console.log(output2)
// buatlah program untuk menghitung BMI dimana menggunakan 
//1.IIFE
//2.Callback function
