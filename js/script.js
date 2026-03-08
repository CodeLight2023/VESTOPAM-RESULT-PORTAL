let menuBtn = document.querySelector('.menu-btn i'),
    header = document.querySelector('header');

menuBtn.addEventListener('click', () => {
    header.classList.toggle('active');
    menuBtn.classList.toggle('bi-x');
});