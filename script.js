const menu = document.querySelector(".menu-icon");

const links = document.querySelector(".navbar .right");

if (menu && links) {
    menu.onclick = () => {
        links.classList.toggle("active");
        menu.querySelector("i").classList.toggle("fa-bars");
        menu.querySelector("i").classList.toggle("fa-xmark");
    };

    links.querySelectorAll("a").forEach((link) => {
        link.onclick = () => {
            links.classList.remove("active");
            menu.querySelector("i").classList.add("fa-bars");
            menu.querySelector("i").classList.remove("fa-xmark");
        };
    });
}
