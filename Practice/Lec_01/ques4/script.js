
var add = document.querySelector("#add");
var remove = document.querySelector("#rem");
var inp = document.querySelector("input");
var li;
var ul = document.querySelector("ul");

add.addEventListener("click", function(){
    if(inp.value.trim() === ''){}
    else{
        li = document.createElement('li');
        li.textContent = inp.value;
        ul.appendChild(li);
        inp.value = '';
    }
})
remove.addEventListener("click", function(){
    var valueToRemove = inp.value.trim();
    var items = document.querySelectorAll("li");

    items.forEach(function(item){
        if(item.textContent === valueToRemove){
            ul.removeChild(item);
        }
    })

    inp.value = "";
})
