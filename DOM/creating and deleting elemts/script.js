var h1 = document.createElement('h1');
h1.textContent = "Hello!";

document.querySelector("body").appendChild(h1);
document.querySelector("body").removeChild(h1);// will remove a child that is made first
