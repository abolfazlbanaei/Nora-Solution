// Abolfazl Banaei
document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("hidden");

      document.querySelectorAll(".animate-on-load").forEach((elemet) => {
        elemet.classList.add("visible");
      });
    }, 500);
  });

  const nav = document.querySelector("#navbar nav");
  const menuToggle = document.querySelector(".menu-toggle");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }
  const fadeInElements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  fadeInElements.forEach((elemet) => {
    observer.observe(elemet);
  });

  const slides = document.querySelectorAll(".testimonial-slide");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, icon) => {
      slide.classList.remove("active");
      if (icon === index) {
        slide.classList.add("active");
      }
    });
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      currentSlide = currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
      showSlide(currentSlide);
    });

    nextBtn.addEventListener("click", () => {
      currentSlide = currentSlide < slides.length - 1 ? currentSlide + 1 : 0;
      showSlide(currentSlide);
    });

    if (slides.length > 0) {
      showSlide(currentSlide);
    }
  }

  const chatToggle = document.querySelector(".chat-toggle");
  const chatBox = document.querySelector(".chat-box");
  const closeChat = document.querySelector(".close-chat");

  if (chatToggle && chatBox && closeChat) {
    chatToggle.addEventListener("click", () => {
      chatBox.classList.toggle("open");
    });

    closeChat.addEventListener("click", () => {
      chatBox.classList.remove("open");
    });
  }

  function openLoginModal() {
    const modal = document.getElementById("loginModal");
    if (modal) {
      modal.style.display = "block";
      document.body.style.overflow = "hidden";
    }
  }

  function closeLoginModal() {
    const modal = document.getElementById("loginModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  }

  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", openLoginModal);
  }

  const closeModalBtn = document.querySelector(".close-modal");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeLoginModal);
  }

  const modal = document.getElementById("loginModal");
  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === this) {
        closeLoginModal();
      }
    });
  }

  const loginForm = document.querySelector(".login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("فرم ورود با موفقیت ارسال شد!");
      closeLoginModal();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
      event.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (navbar) {
      if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });

  setTimeout(() => {
    if (preloader && !preloader.classList.contains("hidden")) {
      preloader.classList.add("hidden");
    }
  }, 3000);
});
