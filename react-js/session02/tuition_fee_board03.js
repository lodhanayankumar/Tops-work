const scchool="Bright HighSchool";
let student="mahesh";
let batch="account";
let m_fees=1800;
let paid=true;

console.log("School : ",scchool);
console.log("Student Name : ",student);
console.log("Batch : ",batch);
console.log("Monthly Fees : ",m_fees);
console.log("Fees Status : ",paid);

let feeB=m_fees;                   //primitive copy
console.log("feeB : ",feeB);

feeB=2500;
console.log("feeb : ",feeB);
console.log("Monthly Fees : ",m_fees);

const student1={name:"Arrave",fees:1800};   //referense copy
const student2=student1;
console.log("student1 : ",student1);
console.log("student2",student2);
student2.fees=2200;
console.log("student1 : ",student1);
console.log("student2",student2);
