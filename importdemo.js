let {simple,compound}=require("./mylibrary");
let main=()=>{
    let si=simple(2000,2,2.5);
    let ci=compound(2000,2,2.5);
    console.log(si,ci);
}
main();