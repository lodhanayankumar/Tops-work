function calcNetFee(months, monthlyFee, discountPercent){
console.log((months*monthlyFee)-(monthlyFee*months*discountPercent*0.01));
}

calcNetFee(6,1800,10);
calcNetFee(3,2200,0);