document.addEventListener("DOMContentLoaded", function () {
  // ===== MOBILE MENU TOGGLE with Bounce =====
  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuButton && mobileMenu) {
    mobileMenu.style.setProperty('--animate-duration', '500ms'); // slower bounce looks good
    let isOpen = false;
    let isAnimating = false;

    const clearAnimation = () => {
      mobileMenu.classList.remove('animate__animated', 'animate__bounceInDown', 'animate__bounceOutUp');
    };

    menuButton.addEventListener('click', () => {
      if (isAnimating) return;
      isAnimating = true;

      if (!isOpen) {
        mobileMenu.classList.remove('hidden');
        clearAnimation();
        void mobileMenu.offsetWidth; // restart animation
        mobileMenu.classList.add('animate__animated', 'animate__bounceInDown');

        mobileMenu.addEventListener('animationend', function openEnd() {
          clearAnimation();
          isAnimating = false;
          isOpen = true;
          mobileMenu.removeEventListener('animationend', openEnd);
        });
      } else {
        clearAnimation();
        void mobileMenu.offsetWidth;
        mobileMenu.classList.add('animate__animated', 'animate__bounceOutUp');

        mobileMenu.addEventListener('animationend', function closeEnd() {
          mobileMenu.classList.add('hidden');
          clearAnimation();
          isAnimating = false;
          isOpen = false;
          mobileMenu.removeEventListener('animationend', closeEnd);
        });
      }
    });
  }
});

// ===== AOS Initialization =====
AOS.init({
  duration: 1000, // animation speed in ms
  once: false // repeat when scroll back
});

// Reset animations when element exits viewport
document.addEventListener('aos:out', ({ detail }) => {
  detail.classList.remove('aos-animate');
});

// ===== Button Bounce Effect =====
document.addEventListener("aos:in", (e) => {
  if (e.detail.id === "quote-btn-wrapper") {
    const btn = document.getElementById("quote-btn");
    btn.classList.add("animate__animated", "animate__bounce");
    setTimeout(() => {
      btn.classList.remove("animate__bounce");
    }, 1500);
  }
});

// ===== Form Section Bounce Animations =====
const formObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate left side (form) with bounceInLeft
      const left = document.getElementById('formLeft');
      left.classList.remove('opacity-0', '-translate-x-20');
      left.classList.add('animate__animated', 'animate__bounceInLeft', 'opacity-100', 'translate-x-0');

      // Animate right side (image) with bounceInRight
      const right = document.getElementById('formRight');
      right.classList.remove('opacity-0', 'translate-x-20');
      right.classList.add('animate__animated', 'animate__bounceInRight', 'opacity-100', 'translate-x-0');

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

formObserver.observe(document.getElementById('contactSection'));
