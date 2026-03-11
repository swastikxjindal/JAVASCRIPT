var start = document.querySelector("#start");
var stop = document.querySelector("#stop");
var intervalID = null;
var count  =0;
start.addEventListener("click", function(){
    if(intervalID === null){
    intervalID = setInterval(function(){
        document.querySelector("h3").textContent = count;
        count++;
    } , 1000)}
})

stop.addEventListener("click", function(){
    clearInterval(intervalID);
    intervalID = null;
})