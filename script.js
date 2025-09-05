

let time=60;
let hittRan=0;
let score=0;



function incScore(){
score+=10;
document.querySelector(".rel-score").textContent=score;
}

function bubbleDO(){

    let clutter="";
for(let i=0;i<=109;i++){
    let nan=Math.floor(Math.random()*10)
   
clutter+=` <div class="bubble">${nan}</div>`;
}

document.querySelector("#panel-btm").innerHTML=clutter;
} 
function timer(){
let timerr=setInterval(function() {   

if(time>0){
    time--;
    document.querySelector(".sec").textContent=time;
}
else{
    clearInterval(timerr)
    document.querySelector("#panel-btm").innerHTML=`<div> the game over <br> your score is ${score}</div>`
}
 }, 1000);
}
function hitt(){
    hittRan = Math.floor(Math.random()*10)
  document.querySelector(".hitt").textContent=hittRan;
}



let pannelBtm=document.querySelector("#panel-btm")
pannelBtm.addEventListener("click",function(dets){
console.log(Number(dets.target.innerHTML))


   let score=0;
    if(hittRan==(Number(dets.target.innerHTML))){

bubbleDO()
hitt()
incScore()


    }
})

hitt()
timer()
bubbleDO()





















