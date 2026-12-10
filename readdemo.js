const fs=require("fs");
let main=()=>{
    console.log("Line 1");
    console.log("Line 2");
    setTimeout(()=>{console.log("Line 3")},2000);
    fs.readFile("abc.txt","utf-8",(err,data)=>{console.log("Line 4",data)});
    //const data=fs.readFileSync("abc.txt","utf-8");
    //console.log(data);
    console.log("Line 5");
}
main();