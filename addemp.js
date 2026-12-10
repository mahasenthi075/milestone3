const {MongoClient}=require("mongodb");
const uri="mongodb://localhost:27017";
const client=new MongoClient(uri);
let main=async()=>{
    await client.connect();
    console.log("Connected to db");
    const db=client.db("empmgmt");           //opening the db
    const employee=db.collection("employee");      //working on collection
    let row={eid:1007,ename:"mary",esal:75900,dept:"IT"};
    await employee.insertOne(row);
    console.log("inserted");
}
main();