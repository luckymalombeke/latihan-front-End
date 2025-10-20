// //Javascript variable & operators
// //1.Javascripts Variable
// // kalau let itu bisa di ganti sedangkan const itu konstan itu tidak bisa di ubah
// //javascript bersifat case sensitive 
// let fullName="John Doe";// camel case 
// let full_name="John Doe"; // snake case
// let Full_name="John Doe";// Pascal case

// console.log(fullName);
// // tipe tipe data yang ada di javascript
// const gender ="male"; //tidak bisa di ubah
// let weight = 90.6 // float
// let age = 30 // integer
// let isMarried= false// boolean
// let grade =null // null
// let address // undefined

// console.log (gender,age,weight,isMarried,grade)
// // kalau ingin menggunakan variable yang sama perlu di ctrl/ supaya bisa dipakai lagi 
// // di ubah jadi komentar
// //javascript operator
// //a .aritmethic operator (+,-,*,/,%,**)
// let bil1=20
// let bil2=5
// console.log(bil1+bil2)//25
// // b.assignment operator( = += dll)
// let bilangan =5
// bilangan +=5
// console.log(bilangan)
// //c.Concatenation
// let firstname ="john"
// let lastname= "doe"
// let fullname = firstname  + " "  + lastname
// console.log(fullname)
// //d.Relational Operator (==, ===, >, <,>=,<=,!=)
// let  bil1=10
// let  bil2= 20
// let  bil3 ="10"
// console.log(bil1==bil3);
// console.log(bil2===bil2);
// //e.Logical Operator (&&,||,!)
// console.log (true && true)//true
// console.log (false && false)//false
// console.log (true|| false)//true
// //f. Ternary operators (? :)
// let age =16
// let isEligible = age >= 17 ? "bisa buat KTP": "belum bisa buat ktp"
// console.log(isEligible)
// // mini exercise
// //buatlah program yang menghitung BMI
// //rumus bmi =berat(kg)/ tinggi(m) * tinggi
// let berat = 65
// let tinggi = 1.72

// let bmi = berat / (tinggi * tinggi)
// console.log(bmi)

// if(bmi > 25){
//     console.log("BMI adalah " + bmi + ", kategori kelebihan berat badan")


// } else {
//     console.log("BMI adalah " + bmi + ", kategori berat badan normal")
// }