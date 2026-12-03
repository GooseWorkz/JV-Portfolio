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

const canvas = document.querySelector("#drawing");
const ctx = canvas.getContext("2d");
const form = document.querySelector("#contact-form");
const colorPicker = document.querySelector("#pen-color");
const lineWeight = document.querySelector("#line-weight");
const lineWeightValue = document.querySelector("#line-weight-value");
let drawing = false;

ctx.lineWidth = Number(lineWeight.value);
ctx.lineCap = "round";
ctx.lineJoin = "round";

function position(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height,
  };
}

canvas.addEventListener("pointerdown", (event) => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);

  const { x, y } = position(event);
  ctx.beginPath();
  ctx.moveTo(x, y);
});

canvas.addEventListener("pointermove", (event) => {
  if (!drawing) return;

  ctx.strokeStyle = colorPicker.value;
  ctx.lineWidth = Number(lineWeight.value);

  const { x, y } = position(event);
  ctx.lineTo(x, y);
  ctx.stroke();
});

function stopDrawing() {
  drawing = false;
  ctx.closePath();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

lineWeight.addEventListener("input", () => {
  lineWeightValue.textContent = lineWeight.value;
});

document.querySelector("#clear-drawing").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

form.addEventListener("submit", () => {
  document.querySelector("#drawing-data").value =
    canvas.toDataURL("image/png");
});