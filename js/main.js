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

const workFilters = document.querySelector('.work-filters');
if (workFilters) {
  const filterButtons = workFilters.querySelectorAll('button[data-filter]');
  const workItems = document.querySelectorAll('.work-container .work-item');
  const normalizeMedium = (medium) => medium
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilters = button.dataset.filter.split(',').map(normalizeMedium);

      workItems.forEach((item) => {
        const itemMedia = item.dataset.medium
          .split(',')
          .map(normalizeMedium);
        item.hidden = !selectedFilters.includes('all')
          && !itemMedia.some((medium) => selectedFilters.includes(medium));
      });

      filterButtons.forEach((filterButton) => {
        filterButton.setAttribute('aria-pressed', String(filterButton === button));
      });
    });
  });
}
