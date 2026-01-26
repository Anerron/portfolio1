const hamburger = document.querySelector('.hamburger'),
        menu = document.querySelector('.menu'),
        closeElem = document.querySelector('.menu__close');

hamburger.addEventListener('click', () => {
    menu.classList.add('active');
});

closeElem.addEventListener('click', () => {
    menu.classList.remove('active');
});

const counters = document.querySelectorAll('.skills__elem-percentage'),
    lines = document.querySelectorAll('.skills__elem-bar_child');

counters.forEach((item, i) => {
    lines[i].style.width = item.innerHTML;
})