let simple=(p,n,r)=>{
    return p*n*r/100;
}

let compound=(p,n,r)=>{
    return p*Math.pow((1+r)/100,n)-p;
}

module.exports={simple,compound}