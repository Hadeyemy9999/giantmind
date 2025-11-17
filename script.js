document.addEventListener("DOMContentLoaded", () => {
  // --- NEW: Hamburger Menu Toggle ---
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.getElementById("main-nav");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when a link is clicked (crucial for mobile UX)
    document.querySelectorAll("#main-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // 1. Sticky Navigation Bar Functionality
  const header = document.querySelector(".navbar");

  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleScroll);

  // 2. Scroll Reveal Animation for Sections
  const revealElements = document.querySelectorAll(
    ".section, .feature-card, .spoke-card, .benefit-col"
  );

  const observerOptions = {
    root: null, // relative to the viewport
    threshold: 0.1,
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((element) => {
    if (element.id !== "hero") {
      scrollObserver.observe(element);
    }
  });

  // 3. Active Navigation Highlighting
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar nav ul li a");

  const activeNavObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          navLinks.forEach((link) => link.classList.remove("active"));
          const activeLink = document.querySelector(
            `.navbar nav ul li a[href="#${entry.target.id}"]`
          );
          if (activeLink) {
            activeLink.classList.add("active");
          }
        }
      });
    },
    {
      root: null,
      threshold: 0.5,
      rootMargin: "-20% 0px -30% 0px",
    }
  );

  sections.forEach((section) => {
    activeNavObserver.observe(section);
  });

  // 4. Unified Form Submission Handler
  const successMessage = document.getElementById("success-message");

  // Check for CANDIDATE form
  const candidateForm = document.getElementById("candidate-form");
  if (candidateForm) {
    candidateForm.addEventListener("submit", function (e) {
      e.preventDefault();
      candidateForm.style.display = "none";
      if (successMessage) successMessage.style.display = "block";
      console.log("Candidate application submitted.");
    });
  }

  // Check for PARTNER form
  const partnerForm = document.getElementById("partner-form");
  if (partnerForm) {
    partnerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      partnerForm.style.display = "none";
      if (successMessage) successMessage.style.display = "block";
      console.log("Partner inquiry submitted.");
    });
  }
});
