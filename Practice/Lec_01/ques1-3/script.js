var btn = document.querySelector("button");
var p = document.querySelector("p");
var img1 = document.querySelector("#img1");
var img2 = document.querySelector("#img2");


// btn.addEventListener('click',function(){
//     // p.textContent = "Hello!!";
//     img1.src = "https://images.unsplash.com/photo-1771655393383-aeded39730fa?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
//     img2.src = "https://images.unsplash.com/photo-1771512198657-603100c5aba0?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

//     var temp = img1.src;
//     img1.src = img2.src;
//     img2.src = temp;

// })

var form = document.querySelector("form");
// var inp1 = document.querySelector("#inp1");
// var inp2 = document.querySelector("#inp2");
var inps = document.querySelectorAll('input[type = "text"]')
var h4 = document.querySelector("h4")

form.addEventListener("submit", function(ev){
    ev.preventDefault();

    // if(inp1.value === '' || inp2.value === ''){
    //     h4.textContent = "Error, Some fields are blank" 
    //     h4.style.color = 'red';
    // }else{
    //     h4.textContent = inp1.value +" "+inp2.value; 
    // }

    for(var i = 0;i<inps.length;i++){
        if(inps[i].value.trim() === ''){
            h4.textContent = "Error, Some fields are blank";
            h4.style.color = 'red';
            break;
        }
          
    }
    
})
