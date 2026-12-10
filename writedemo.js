const fs=require("fs");
let main=()=>{
    console.log("Line 1");
    let str="one\ntwo\ngrapes\napple\n";
    fs.writeFile("xyz.txt",str,"utf-8",()=>{console.log("created")})
    console.log("Line 2");
}
main();