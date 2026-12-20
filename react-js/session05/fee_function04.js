const fu= amount =>"₹"+amount.toLocaleString("eng-IN");
function buildReceipt(name, months, monthlyFee, discountPercent, lateDays){
    return name +" |fee : "+fu((months * monthlyFee))+" |late fee : "+fu((lateDays*50))+" |total fee : "+ fu(((monthlyFee*months)+(lateDays*50)-(monthlyFee*months*0.01*discountPercent)));
}

console.log(buildReceipt("Arave",6,1600,10,1));
console.log(buildReceipt("Arave",8,1800,15,0));
console.log(buildReceipt("Arave",4,2000,8,8));


