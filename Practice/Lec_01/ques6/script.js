var home = document.querySelector("#home");
var about = document.querySelector("#about");
var contact = document.querySelector("#contact");

var hometext = document.querySelector("#hometext");
var abouttext = document.querySelector("#abouttext");
var contacttext = document.querySelector("#contacttext");

hometext.style.display = 'block';
hometext.style.width = '50%';

home.addEventListener('click', function(){
    removeAll();
    hometext.style.display = 'block';
    // abouttext.style.display = 'none';
    // contacttext.style.display = 'none';
    hometext.style.width = '50%';
})
about.addEventListener('click', function(){
    // hometext.style.display = 'none';
    // contacttext.style.display = 'none';
    removeAll();
    abouttext.style.display = 'block';
    abouttext.style.width = '50%';
})
contact.addEventListener('click', function(){

    removeAll();
    contacttext.style.display = 'block';
    // hometext.style.display = 'none';
    // abouttext.style.display = 'none';

    contacttext.style.width = '50%';
})

function removeAll() {
    document.querySelectorAll('h3').forEach(function(h3){
        h3.style.display = 'none';
    })

    
}