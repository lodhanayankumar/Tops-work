const scchool="fire tution";

let attempt=1;
let attempttopaid=4;

do{
    if(attempt===attempttopaid){
        console.log("Attempt : "+attempt+ " paid");
    }
    else{
        console.log("Attempt : "+attempt+" failed");
    }
    attempt++;
}while(attempt<=5&& attempt<=attempttopaid);
if(attempttopaid>5){
    console.log("to many try to try agin later.");
}