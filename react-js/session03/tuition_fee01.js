const scchool="Bright HighSchool";
let student="mahesh";
let batch="account";
let m_fees=1800;
let lateDays = 4;
let siblingdis=0.10;
let month=6;
let letchar=50;

console.log("School : ",scchool);
console.log("Student Name : ",student);
console.log("Batch : ",batch);
console.log("Monthly Fees : ",m_fees);
let Netfee =(m_fees*month)-(m_fees*month*siblingdis)+(lateDays*letchar);
console.log("Net payble Fees : ",Netfee);
