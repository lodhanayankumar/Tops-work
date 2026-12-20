const title=document.getElementById("board_title");
const boardDate=document.getElementById("boardDate");

title.innerHTML="<span>green land socity prime</span>";
boardDate.innerText="Updated: 12 Nov";

const col=document.querySelector("li.urgent");
col.style.color="red";
col.style.fontWeight="bold";
col.style.backgroundColor="#ffffcc";

let count=3;
let ncount=document.getElementById("noticecount");
let input=document.getElementById("newNotice");
let list=document.getElementById("noticeList");
let taxt=input.value;
list.innerHTML+="<li>"+taxt+"</li>";

count++;
ncount.innerText="notice count : "+count;
if(count>3){
    title.style.color="red";
}