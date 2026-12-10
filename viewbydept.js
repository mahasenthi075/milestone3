const {MongoClient}=require("mongodb");
const uri="mongodb://localhost:27017";
const client=new MongoClient(uri);
let main=async()=>{
    await client.connect();
    console.log("Connected to db");
    const db=client.db("empmgmt");           //opening the db
    const employee=db.collection("employee");      //working on collection
    let elist=await employee.find({dept:"HR"}).toArray();     //querrying the collection
    console.log("elist");
}
main();