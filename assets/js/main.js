window.addEventListener("load", function () {
    setTimeout(function () {
        document.querySelector(".overlay")
            .classList.add("d-none");
    },500);
});


const swiper = new Swiper(".mySwiper", {
  slidesPerView: 5,
  centeredSlides: true,
  spaceBetween: 20,
  loop: true,
  initialSlide: 2,

  pagination: {
    el: ".mySwiper .swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    0: {
      slidesPerView: 1.5,
    },
    768: {
      slidesPerView: 3,
    },
    1200: {
      slidesPerView: 5,
    },
  },
});
