  const swiper = new Swiper(".facilitySwiper", {
    slidesPerView: 3,
    centeredSlides: true,
    loop: true,
    spaceBetween: 100,
    speed: 700,

    autoplay: {
      delay: 2800,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 100,
      }
    }
  });

  // Hover pause
  const box = document.querySelector(".facilitySwiper");
  box.addEventListener("mouseenter", () => swiper.autoplay.stop());
  box.addEventListener("mouseleave", () => swiper.autoplay.start());

// hero section js 

  const video = document.getElementById("heroVideo");
        const btn = document.getElementById("soundToggle");

        btn.addEventListener("click", () => {
            video.muted = !video.muted;

            // Update button icon
            btn.textContent = video.muted ? "🔇" : "🔊";
        });

// carousel js 

let index = 0;
const slides = document.querySelectorAll("#twCarousel .carousel-slide");
const dots = document.querySelectorAll("#twCarousel .dot");

function showSlide(i) {
    slides.forEach((slide, idx) => {
        slide.classList.toggle("opacity-100", idx === i);
        slide.classList.toggle("opacity-0", idx !== i);
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle("opacity-100", idx === i);
        dot.classList.toggle("opacity-50", idx !== i);
    });

    index = i;
}

function nextSlide() {
    showSlide((index + 1) % slides.length);
}

let interval = setInterval(nextSlide, 3000);

// DOT CLICK EVENT
dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        clearInterval(interval);
        showSlide(i);
        interval = setInterval(nextSlide, 3000);
    });
});

