const menu = document.querySelector(".menu-icon");

const links = document.querySelector(".navbar .right");

if (menu && links) {
    menu.onclick = () => {
        links.classList.toggle("active");
        menu.querySelector("i").classList.toggle("fa-bars");
        menu.querySelector("i").classList.toggle("fa-xmark");
    };
}
