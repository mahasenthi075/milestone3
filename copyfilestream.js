const fs=require("fs");
let main=()=>{
    let readable=fs.createReadStream("abc.txt");
    let writable=fs.createWriteStream("hindu.txt");
    readable.pipe(writable);
    console.log("file copied");
}
main();