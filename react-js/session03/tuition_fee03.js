const scchool="Bright HighSchool";

let fee;
let feepaid;
let feeband;
let paymentstatus;
// student 01

 fee=1200;
 feeband;
 feepaid = true;
 paymentstatus=feepaid ? "paid":"due";
if(fee<1500){
    feeband="basic";
}else if(1500<=fee && fee<=2500){
    feeband="Standerd";
}else{
    feeband="Premium";
}
console.log("payment status : "+paymentstatus+"|| packege : "+feeband);

//student 02

 fee=1800;
 feeband;
 feepaid = false;
 paymentstatus=feepaid ? "paid":"due";
if(fee<1500){
    feeband="basic";
}else if(1500<=fee && fee<=2500){
    feeband="Standerd";
}else{
    feeband="Premium";
}
console.log("payment status : "+paymentstatus+"|| packege : "+feeband);

//student 03

 fee=2500;
 feeband;
 feepaid = true;
 paymentstatus=feepaid ? "paid":"due";
if(fee<1500){
    feeband="basic";
}else if(1500<=fee && fee<=2500){
    feeband="Standerd";
}else{
    feeband="Premium";
}
console.log("payment status : "+paymentstatus+"|| packege : "+feeband);

//studendt 04


 fee=3000;
 feeband;
 feepaid = false;
 paymentstatus=feepaid ? "paid":"due";
if(fee<1500){
    feeband="basic";
}else if(1500<=fee && fee<=2500){
    feeband="Standerd";
}else{
    feeband="Premium";
}
console.log("payment status : "+paymentstatus+"|| packege : "+feeband);