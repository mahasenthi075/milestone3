let fs=require("fs");
let main=()=>{
    fs.copyFile("abc.txt","college.txt",()=>console.log("copied"));
    fs.unlink("hindu.txt",()=>console.log("file deleted"));
    fs.rename("xyz.txt","corp.txt",()=>console.log("file renamed"));
}
main();