let count=0;
let totalclicks=0;
const display=document.getElementById("count");
const total=document.getElementById("total-clicks");
const increase=document.getElementById("increase");
const decrease=document.getElementById("decrease");
reset=document.getElementById("reset");
function update(){
    display.innerHTML=count;
    total.innerHTML=totalclicks;
    if (count>=0){
        display.style.color="green";
    }
    else if (count<0){
        display.style.color="red";
    }
}
increase.addEventListener("click",()=>{
    count++;
    totalclicks++;
    update();
});
decrease.addEventListener("click",()=>{
    count--;
    totalclicks++;
    update();
});
reset.addEventListener("click",()=>{
    count=0;
    totalclicks++;
    update();
});

