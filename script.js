
// EMAILJS INITIALIZATION
emailjs.init({
    publicKey: "e0MFKLP0DCaby-Hx_"
});

// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .skill-card, .learning-box, .project-card, .education-card, .contact-card, .contact-form-box"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("show");
    });
}

// REAL-TIME CONTACT FORM
const contactForm = document.querySelector(".contact-form-box form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            await emailjs.sendForm(
                "service_3xjljee",
                "template_3xw0jyk",
                contactForm
            );

            alert("Message sent successfully! Thank you for contacting me.");

            contactForm.reset();

        } catch (error) {
            console.error("EmailJS Error:", error);

            alert("Message could not be sent. Please try again later.");

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}
// TYPING ANIMATION
const typingText = document.getElementById("typing-text");

if (typingText) {
    const roles = [
        "Full Stack Developer",
        "Web Developer",
        "Frontend Developer",
        "Backend Developer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        typingText.textContent = currentRole.substring(0, charIndex);

        if (!isDeleting && charIndex < currentRole.length) {
            charIndex++;
            setTimeout(typeEffect, 50);
        } 
        else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 25);
        } 
        else {
            isDeleting = !isDeleting;

            if (!isDeleting) {
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeEffect, 100);
            } else {
                setTimeout(typeEffect, 500);
            }
        }
    }

    typeEffect();
}
