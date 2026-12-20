const scchool="fire tution";

const fees=[1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000];
console.log("for...of..apply")
for(const fee of fees){
     if(fee<1500){
        continue;
     }
     console.log(fee);
}

console.log("for...each...");
fees.forEach((fee)=>{
        if(fee<1500){
        return;
     }
     console.log(fee);
});