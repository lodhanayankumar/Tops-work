const scchool="fire tution";
const tfee=[1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000];
let total=0;

for (let i=0;i<tfee.length;i++){
    total=total+tfee[i];
    console.log("student : "+(i+1)+ " paid fee : "+tfee[i]);
}
console.log("all student total fees "+total+ "of this month.");