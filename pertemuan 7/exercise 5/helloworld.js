let condition =true
const helloWorld = new Promise((resolve,reject)=>{
    if (condition){
        resolve(setTimeout(()=>{
     console.log("helloworld")

 },2000))
    }
    else{
        reject()
    }

})
export default helloWorld;