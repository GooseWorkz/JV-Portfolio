// JS scripts placed here
// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
let menuOpen = false;

hamburger.addEventListener('click', () => {
    if (menuOpen == false) {
    navLinks.style.display = "block";
    menuOpen = true;
    }
    else if (menuOpen == true) {
    navLinks.style.display = "none";
    menuOpen = false;
    }
 });

const carousel = document.querySelector('.carousel-imgs');
if (carousel) {
  if (!window.jQuery || !window.jQuery.fn.slick) {
    throw new Error('Carousel requires jQuery and Slick to be loaded first.');
  }

  window.jQuery(carousel).slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  });
}
