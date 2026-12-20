const lateFee = function (day){
   if(day<=5 && 0<day){
    return day*50;
   }else if(day>5){
    return (5*50)+(day-5)*100;
   }else{
    return "not valid day";
   }
}
console.log(lateFee(7));
console.log(lateFee(5));
console.log(lateFee(0));