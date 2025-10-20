//javascript conitional and loop
//a. if-else
let suhu = 38;
if (suhu>=37){
    console.log("suhu panas");

}
else{
    console.log("suhu normal");

}
//2.nested if
let nilai = 85;
if (nilai >=90 && nilai <=100){
    console.log("A")

}
 else if (nilai >=80 && nilai <=90){
    console.log("B")
 }
 else if(nilai >=70 && nilai <=80)
 {
    console.log("C")
 }
 else if (nilai <=70){
    console.log("D")
 }
 else{
    console.log("out of range")
 }
 //3.switch case
 let hari =1;
 switch (hari){
    case 1: console.log("sunday");
    break
    case 2:console.log("monday");
    break
    case 3:console.log("tuesday");
    break
    case 4: console.log("wednesday");
    break
    case 5: console.log("thursday");
    break
    case 6: console.log("friday");
    break
    case 7: console.log("saturday");
    break
 }
 //Javascript loop
 //a.for-loop
//  for (let i=0; i<10;i++){
//     console.log(i);
//  }
// //b.while-loop
// let i =1;
// while (i<=10){
//     console.log(i);
//     i++;
// }
// let i=1;
// do {
//     console.log(i);
//     i++
// }
// while (i<=10)
// array built in method
 let numbers =[1,2,3,4,5];
 console.log(numbers);
 for (let i=0;i<numbers.length;i++){
    console.log(numbers[i])
}
//1.for each
numbers.forEach(function (value){
    console.log(value);

});
//2.map
let output= numbers.map(function(value){
    return value +2
})
console.log(output)
//3.filter
let output2 =numbers.filter(function(value){
    return value > 2;
})
console.log(output2)
let output3 =numbers.find(function(value){
    return value > 2;
})
console.log(output3)