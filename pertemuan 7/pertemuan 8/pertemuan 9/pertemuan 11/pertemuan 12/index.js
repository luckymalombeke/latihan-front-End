//asyncronous javascript adalah multi thread dan dia non blocking
// syncronous adalah single thread istilah lainnya adalah blocking
console.log("proses 1")
console.log("proses 2")
//dua jenis asyncronus
//1.pararel
// setTimeout(()=>{
//     console.log("proses 1")

// },7000)

// console.log("proses 2")
// setTimeout(()=>{
//     console.log("proses 3")
// },5000)
// console.log("proses 4")
//2.concurrent
//promise(ES6)
let condition =true
const newPromise = new Promise((resolve,reject)=>{
    if (condition){
        resolve("BERHASIL")
    }
    else{
        reject("Gagal")
    }

})
//pakai promise
// 1.then -catch
// newPromise
// .then ((result) => `proses 1 ${result} !!!`)
// .then((result2) => console.log(result2))
// .catch((error)=> console.log(error))
//2. async- await
//buat dalam function
//   const func = async ()=>{
//      let result = await newPromise
//      console.log(result)
//   }
//mini exercise
const getData = (async () =>{
    let response = await fetch ("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();
    //let names = users.map(user => user.name);
    users.forEach(item => console.log(item.name));
    })();




