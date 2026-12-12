
document.addEventListener("DOMContentLoaded", () => {

    // 1. Smooth scroll for Get Started buttons
    const getStartedButtons = document.querySelectorAll(".get-started");
    const contactSection = document.querySelector("#contact");
  
    getStartedButtons.forEach(button => {
      button.addEventListener("click", () => {
        contactSection?.scrollIntoView({
          behavior: "smooth"
        });
      });
    });
  
  
// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const arrow = item.querySelector(".faq-arrow");

    question.addEventListener("click", () => {

        // Close all other questions
        faqItems.forEach((faq) => {
            if (faq !== item) {
                faq.classList.remove("active");
                faq.querySelector(".faq-arrow").textContent = "⌄";
            }
        });

        // Toggle selected question
        item.classList.toggle("active");

        arrow.textContent = item.classList.contains("active") ? "⌃" : "⌄";
    });
});

  // Contact Form Validation
const contactForm = document.querySelector("#contactForm");

contactForm?.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    const phonePattern = /^[0-9]{10}$/;

    if (!name || !phone || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    alert("Thank you! Your message has been submitted.");

    contactForm.reset();
});
  
    // 4. Mobile navigation menu
    const menuButton = document.querySelector("#menuButton");
    const navMenu = document.querySelector("#navMenu");
  
    menuButton?.addEventListener("click", () => {
      navMenu?.classList.toggle("show");
    });
  
  
    // 5. Testimonial navigation
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const prevButton = document.querySelector("#prevTestimonial");
    const nextButton = document.querySelector("#nextTestimonial");
  
    let currentTestimonial = 0;
  
    function showTestimonial(index) {
      testimonialCards.forEach((card, i) => {
        card.style.display = i === index ? "flex" : "none";
      });
    }
  
    if (testimonialCards.length > 1) {
      showTestimonial(currentTestimonial);
  
      nextButton?.addEventListener("click", () => {
        currentTestimonial =
          (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
      });
  
      prevButton?.addEventListener("click", () => {
        currentTestimonial =
          (currentTestimonial - 1 + testimonialCards.length) %
          testimonialCards.length;
        showTestimonial(currentTestimonial);
      });
    }
  
  });

  
  