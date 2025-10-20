//String literal,Arrow function,default parameter
//.1 String literal
let Fullname="John doe"
let age =30
let address ="Manado"
//Halo,Nama saya John doe ,umur saya 30 tahun
//dan saya tinggal diManado
let kalimat=

"Halo,nama saya "+
Fullname +
"umur saya "+ 
age
+
"tahun dan saya tinggal di "
+ address
console.log(kalimat)
let kalimat2=`Halo,nama saya ${Fullname} umur saya ${age+1} tahun  dan saya tinggal di ${address}`
console.log(kalimat2)
let kalimat3=``
//2.Arrow function
function sayGreetings(fullname){
    return`Halo my name is ${fullname}`
}
console.log((sayGreetings("john doe")))
const sayGreetings2= (fullname)=> {
    return `Hello myname is ${fullname}`
}
// arrow function pada callback
let numbers=[1,2,3,4,5]
let output =numbers.map((item)=>item);
console.log(output)
//arrow function pada IIFE
let output2=(()=>"hello")();
console.log(output2)
//3.Default Parameter
// const sayGreetings3=(Fullname,age,address)=>`halo nama saya ${Fullname} dan umur saya ${age} dan tinggal di ${address}`
// if (Fullname == undefined){
//     Fullname="BOB"
// }
// console.log(sayGreetings3("John",30,"Manaodo"))
const sayGreetings3=(Fullname="bib",age=33,address="manado")=>`halo nama saya ${Fullname} dan umur saya ${age} dan tinggal di ${address}`

console.log(sayGreetings3("john"))
let countries = ["Afghanistan","Albania","Algeria","Andorra","Angola","Anguilla","Antigua &amp;Barbuda","Argentina","Armenia","Aruba","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia &amp; Herzegovina","Botswana","Brazil","British Virgin Islands","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Cape Verde","Cayman Islands","Chad","Chile","China","Colombia","Congo","Cook Islands","Costa Rica","Cote D Ivoire","Croatia","Cruise Ship","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Estonia","Ethiopia","Falkland Islands","Faroe Islands","Fiji","Finland","France","French Polynesia","French West Indies","Gabon","Gambia","Georgia","Germany","Ghana","Gibraltar","Greece","Greenland","Grenada","Guam","Guatemala","Guernsey","Guinea","Guinea Bissau","Guyana","Haiti","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Isle of Man","Israel","Italy","Jamaica","Japan","Jersey","Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyz Republic","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macau","Macedonia","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritania","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro","Montserrat","Morocco","Mozambique","Namibia","Nepal","Netherlands","Netherlands Antilles","New Caledonia","New Zealand","Nicaragua","Niger","Nigeria","Norway","Oman","Pakistan","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Puerto Rico","Qatar","Reunion","Romania","Russia","Rwanda","Saint Pierre &amp; Miquelon","Samoa","San Marino","Satellite","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","South Africa","South Korea","Spain","Sri Lanka","St Kitts &amp; Nevis","St Lucia","St Vincent","St. Lucia","Sudan","Suriname","Swaziland","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor L'Este","Togo","Tonga","Trinidad &amp; Tobago","Tunisia","Turkey","Turkmenistan","Turks &amp; Caicos","Uganda","Ukraine","United Arab Emirates","United Kingdom","Uruguay","Uzbekistan","Venezuela","Vietnam","Virgin Islands (US)","Yemen","Zambia","Zimbabwe"];
let output3=countries.findIndex((item)=>item === "Indonesia")
console.log(output3)