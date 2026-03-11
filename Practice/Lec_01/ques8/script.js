var inp = document.querySelector("input");

var data = [
    {name: "Shaurya" ,src: 'https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    {name: "Swastik" ,src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    {name: "Tanish" ,src: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=1921&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    {name: "Sarthak" ,src: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
]

var pers = "";

data.forEach(function(elem){
    pers+= `<div class="person">
                <div class="img">
                    <img src="${elem.src}">
                </div>
                <h3>${elem.name}</h3>
            </div>`
})

document.querySelector(".people").innerHTML = pers;

inp.addEventListener("input", function(){
    var matching = data.filter(function(e){
        var inputVal = inp.value;
        return e.name.startsWith(inputVal);
    })

    var newusers = "";

    matching.forEach(function(elem){
        newusers+= `<div class="person">
                <div class="img">
                    <img src="${elem.src}">
                </div>
                <h3>${elem.name}</h3>
            </div>`
    })
    document.querySelector(".people").innerHTML = newusers;
})