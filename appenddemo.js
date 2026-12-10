const fs=require("fs");
let main=()=>{
    console.log("Line 1");
    let str="papaya\nstrawberry\norange\nlemon\n";
    fs.appendFile("xyz.txt",str,"utf-8",()=>{console.log("appended")})
    //fs.appendFileSync("xyz.txt",str,"utf-8");
    console.log("Line 2");
}
main();