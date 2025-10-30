const hum = document.querySelector("[data-hum]");
const nav = document.querySelector("[data-nav]");
hum.addEventListener('click' , function(e){
    nav.classList.toggle("active")
    e.target.classList.toggle("error")
})
