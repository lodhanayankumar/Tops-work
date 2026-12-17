const scchool="Bright HighSchool";

//student 01
let attendence=70;
let feepaid=true;
let haspermission=true;
let canWriteTest=(attendence>=75&&feepaid===true)||haspermission===true;
console.log("student 1 can attend test : ",canWriteTest); 

//student 02
attendence=80;
feepaid=false;
haspermission=false;
canWriteTest=(attendence>=75&&feepaid===true)||haspermission===true;
console.log("student 2 can attend test : ",canWriteTest); 

//student 03
attendence=60;
feepaid=false;
haspermission=true;
canWriteTest=(attendence>=75&&feepaid===true)||haspermission===true;
console.log("student 3 can attend test : ",canWriteTest); 