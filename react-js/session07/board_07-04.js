const title=document.getElementById("board_title");
const boardDate=document.getElementById("boardDate");

title.innerHTML="<span>green land socity prime</span>";
boardDate.innerText="Updated: 12 Nov";

let ncount=document.getElementById("noticecount");
let input=document.getElementById("newNotice");
let list=document.getElementById("noticeList");
let button=document.getElementById("btn");
let category=document.getElementById("category");
let boarderColour="orange";
let charCount=document.getElementById("charCount");
let clear=document.getElementById("clear");

let count=0;
ncount.innerText = "notice count : " + count;
category.onchange= function (){
    if(category.value=="Maintenance"){
        boarderColour="orange";
    }else if(category.value=="Event"){
        boarderColour="green";
    }else{
        boarderColour="red";
    }
}
function add(){
    let taxt=input.value;
    if(taxt.trim()===""){
        alert("enter value");
        return;
    }
    let li=document.createElement("li");
    li.innerText= taxt;
    li.style.borderLeft="5px solid " + boarderColour;
    list.appendChild(li);
    count++;
    ncount.innerText="notice count : "+count;
   
    if(count>3){
    title.style.color="red";
    }
   
    input.value="";
    charCount.innerText="char count : 0";
}
button.addEventListener("click",add);
input.addEventListener("keyup",function(e){
    if(e.key=="Enter"){
        add();
    }else{
        charCount.innerText="char count: "+ e.target.value.length;
    }
}
)
function clean(){
ncount.innerText = "notice count : " + 0;
title.style.color="";
list.innerHTML="";
}
clear.addEventListener("click",clean);