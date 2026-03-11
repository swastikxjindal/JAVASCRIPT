var btn = document.querySelector("button");
var h1 = document.createElement("h1");

btn.addEventListener('click', function(){
    h1.textContent = "hey";
    document.querySelector("body").appendChild(h1);  
})


//Event Object

document.querySelector("body").addEventListener("mousemove", function(dets){
    console.log(dets);
})