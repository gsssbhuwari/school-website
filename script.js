let images = ["C:\Users\LENOVO\Desktop\Website\images\school f.jpeg", "C:\Users\LENOVO\Desktop\Website\images\school Tin shed.jpeg"];
let index = 0;

function changeSlide() {
    document.getElementById("slide").src = C:\Users\LENOVO\Desktop\Website\images[index];
    index = (index + 1) % images.length;
}

setInterval(changeSlide, 3000);
function toggleMenu() {
    let menu = document.getElementById("menu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

