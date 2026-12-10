const fs=require("fs");
let main=()=>{
    let readStream=fs.createReadStream("abc.txt",{"encoding":"utf-8","highWaterMark":10})
    readStream.on("data",(data)=>{console.log("received");console.log(data);})
    readStream.on("end",()=>console.log("finished"));
    readStream.on("error",(err)=>console.log(err));
}
main();