const buttonUp = document.querySelector('.button-up');
const showButton = () => {
    window.scrollY >= 300
    ? buttonUp.classList.add('show-button-up')
    : buttonUp.classList.remove('show-button-up')
}

window.addEventListener('scroll', showButton);