var timer = document.getElementById("timer")
var btnstart=document.getElementById("start")
let second = 0;
let interval = null;
function start() {
    interval = setInterval(function () {
        ++second
        updateDisplay()

    }, 1000)
    btnstart.disabled=true 
}

function updateDisplay() {
    var hours = String(Math.floor(second / 3600)).padStart(2, "0")
    var mint = String(Math.floor((second % 3600) / 60)).padStart(2, "0")
    var sec = String(Math.floor(second % 60)).padStart(2, "0")

    
    timer.innerText = `${hours}:${mint}:${sec}`

}

function reset(){
    
second=0
clearInterval(interval);
btnstart.disabled=false
timer.innerText = "00:00:00"



}

function stopfunc(){

    clearInterval(interval);
    interval=null
    btnstart.disabled=false
    
 


}


// 4200/3600=> hours 

// 4590