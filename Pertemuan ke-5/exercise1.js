//nama:Malombeke,Edward lucky
//1.IIFE
let hasil= (function(berat,tinggi){
    let bmi = berat / (tinggi * tinggi)
    return  result = bmi > 25 ?" BMI kamu adalah "+ bmi + "overweight":" BMI kamu adalah "+ bmi + "  normal"
    

})(66,172);
console.log(hasil)
//2.Callback

//callback functioon harus adalah bersifat anonymous
function calculatedBMI(callback){
   let result_2 = callback(66,1.72);
   return result_2;


}
let hasil_2=calculatedBMI(function(berat,tinggi){
    let bmi = berat / (tinggi * tinggi)
    return  hasil = bmi > 25 ?" BMI kamu adalah "+ bmi + "overweight":" BMI kamu adalah "+ bmi + "  normal"
})
console.log(hasil_2);
let person =["nama","lucky"]
console.log(person[1])


