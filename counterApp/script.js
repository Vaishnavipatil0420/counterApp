let count = 0;
const display =document.getElementById("count-display");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
// this function syncs the display with the current count value
function updateDisplay(){
    display.textContent = count;
    //visual feedback: change color based on positive/ negative/zero
    if(count>0){
        display.style.color = "#16A34A";
    } else if (count<0){
        display.style.color = "#DC2626";
    } else {
        display.style.color = "#1E293B";
    }
}
//when "increase" button is clicked
increaseBtn.addEventListener("click",()=>{
    console.log("Value incremented");
    count++;
    updateDisplay();
});
//when "decrease" button is clicked
decreaseBtn.addEventListener("click",()=>{
    console.log("Value decremented");
    count--;
    updateDisplay();
});
//when "reset" button is clicked
resetBtn.addEventListener("click",()=>{
    console.log("Value reset");
    count=0;
    updateDisplay();
});