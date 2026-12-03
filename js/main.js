// JS scripts placed here
// Hamburger menu toggle
const logo = document.querySelector('.logo');
const navigationMenus = Array.from(
  document.querySelectorAll('.hamburger[aria-controls]')
)
  .map((button) => ({
    button,
    links: document.getElementById(button.getAttribute('aria-controls')),
  }))
  .filter((menu) => menu.links);

const positionMenuLogo = (links) => {
  const firstLink = links.querySelector('li:not(.instagram-nav-item) a');
  if (!logo || !firstLink) return;

  const logoHeight = logo.getBoundingClientRect().height;
  const firstLinkTop = firstLink.getBoundingClientRect().top;
  logo.style.top = `${Math.max(12, (firstLinkTop - logoHeight) / 2)}px`;
};

const closeNavigationMenus = () => {
  navigationMenus.forEach(({ button, links }) => {
    links.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute(
      'aria-label',
      button.classList.contains('footer-hamburger')
        ? 'Open footer navigation menu'
        : 'Open navigation menu'
    );
  });

  document.documentElement.classList.remove('menu-open');
  document.body.classList.remove('menu-open');
  if (logo) logo.style.removeProperty('top');
};

const openNavigationMenu = ({ button, links }) => {
  closeNavigationMenus();
  links.classList.add('is-open');
  button.setAttribute('aria-expanded', 'true');
  button.setAttribute(
    'aria-label',
    button.classList.contains('footer-hamburger')
      ? 'Close footer navigation menu'
      : 'Close navigation menu'
  );
  document.documentElement.classList.add('menu-open');
  document.body.classList.add('menu-open');
  positionMenuLogo(links);
};

navigationMenus.forEach((menu) => {
  menu.button.addEventListener('click', () => {
    if (menu.button.getAttribute('aria-expanded') === 'true') {
      closeNavigationMenus();
    } else {
      openNavigationMenu(menu);
    }
  });

  menu.links.addEventListener('click', (event) => {
    if (
      menu.button.getAttribute('aria-expanded') === 'true'
      && event.target instanceof Element
      && event.target.closest('a')
    ) {
      closeNavigationMenus();
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  const activeMenu = navigationMenus.find(
    ({ button }) => button.getAttribute('aria-expanded') === 'true'
  );
  if (activeMenu) {
    closeNavigationMenus();
    activeMenu.button.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1000) {
    closeNavigationMenus();
    return;
  }

  const activeMenu = navigationMenus.find(
    ({ button }) => button.getAttribute('aria-expanded') === 'true'
  );
  if (activeMenu) positionMenuLogo(activeMenu.links);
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
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
}

const workFilters = document.querySelector('.work-filters');
if (workFilters) {
  const filterButtons = workFilters.querySelectorAll('button[data-filter]');
  const filterSelect = workFilters.querySelector('.work-filter-select');
  const workItems = document.querySelectorAll('.work-container .work-item');
  const normalizeMedium = (medium) => medium
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const applyFilter = (filterValue) => {
    const selectedFilters = filterValue.split(',').map(normalizeMedium);

    workItems.forEach((item) => {
      const itemMedia = item.dataset.medium
        .split(',')
        .map(normalizeMedium);
      item.hidden = !selectedFilters.includes('all')
        && !itemMedia.some((medium) => selectedFilters.includes(medium));
    });

    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filterValue));
    });

    if (filterSelect) {
      filterSelect.value = filterValue;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter);
    });
  });

  if (filterSelect) {
    filterSelect.addEventListener('change', () => {
      applyFilter(filterSelect.value);
    });
  }
}

const canvas = document.querySelector("#drawing");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const form = document.querySelector("#contact-form");
  const colorPicker = document.querySelector("#pen-color");
  const lineWeight = document.querySelector("#line-weight");
  const lineWeightValue = document.querySelector("#line-weight-value");
  const clearDrawing = document.querySelector("#clear-drawing");
  const drawingData = document.querySelector("#drawing-data");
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

  clearDrawing.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  form.addEventListener("submit", () => {
    drawingData.value = canvas.toDataURL("image/png");
  });
}