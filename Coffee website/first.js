// Smooth Scroll for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // Default jump ko rokta hai

        const targetId = this.getAttribute('href'); // #about, #menu, etc.
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Mobile menu ko close bhi kar dein
        document.body.classList.remove("show-mobile-menu");
    });
});



const menuopenbutton = document.querySelector("#menu-open-button")
const menuclosebutton = document.querySelector("#menu-close-button")




menuopenbutton.addEventListener('click',()=>{
// Toogle mobile menu visibility
document.body.classList.toggle("show-mobile-menu");

});

menuclosebutton.addEventListener('click',()=> menuopenbutton.click());

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
//   Responsive breakpoints
  breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    }
  }
});