let swipers = [];
const breakpoint = 1200;

function initSwipers() {
  const swiperElements = document.querySelectorAll(".swiper");
  swiperElements.forEach((el) => {
    if (el.dataset.initialized === "true") return;

    const swiper = new Swiper(el, {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        el: el.querySelector(".swiper-pagination"),
        clickable: true,
      },
      navigation: {
        nextEl: el.querySelector(".swiper-button-next"),
        prevEl: el.querySelector(".swiper-button-prev"),
      },
      breakpoints: {
        [breakpoint]: { slidesPerView: 2 },
      },
    });

    el.dataset.initialized = "true";
    swipers.push(swiper);
  });
}

function destroySwipers() {
  swipers.forEach((swiper) => swiper.destroy(true, true));
  swipers = [];
  document.querySelectorAll(".swiper").forEach((el) => {
    el.dataset.initialized = "false";
  });
}

function checkSwipers() {
  if (window.innerWidth < breakpoint && swipers.length > 0) {
    destroySwipers();
  } else if (window.innerWidth >= breakpoint && swipers.length === 0) {
    initSwipers();
  }
}

window.addEventListener("load", checkSwipers);
window.addEventListener("resize", checkSwipers);
