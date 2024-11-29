const burgerMenu = document.querySelector('.burger-menu');
const menuVisible = document.querySelector(".menu__container");

burgerMenu.addEventListener('click', () => {
   document.body.classList.toggle("scroll");
   burgerMenu.classList.toggle("cross");
   menuVisible.classList.toggle("visible");
});

menuVisible.addEventListener("click", (event) => {
    if (event.target.classList.contains("text")) {
    document.body.classList.remove("scroll");
    burgerMenu.classList.remove("cross");
    menuVisible.classList.remove("visible");
    }
});

