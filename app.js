/* =========================================
   I'M JO TECH - WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});


/* =========================================
   2. SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   3. NAVIGATION ACTIVE LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   4. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .skill-card, .highlight-card, .platform-card, .qr-feature-card, .portfolio-card, .staff-verification, .contact-container"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


/* =========================================
   5. WHATSAPP BUTTON INTERACTION
========================================= */

const whatsappButtons = document.querySelectorAll(".floating-whatsapp");

whatsappButtons.forEach(function (button) {

    button.setAttribute("aria-label", "Chat with I'M JO TECH on WhatsApp");

});


/* =========================================
   6. EXTERNAL LINKS SECURITY
========================================= */

document.querySelectorAll('a[target="_blank"]').forEach(function (link) {

    link.setAttribute("rel", "noopener noreferrer");

});


/* =========================================
   7. NAVIGATION SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================================
   8. BACK TO TOP SUPPORT
========================================= */

window.addEventListener("load", function () {

    if (window.location.hash) {

        const target = document.querySelector(window.location.hash);

        if (target) {

            setTimeout(function () {

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 300);

        }

    }

});


/* =========================================
   9. CONSOLE BRANDING
========================================= */

console.log(
    "%c I'M JO TECH ",
    "background:#071a35;color:#ffffff;font-size:20px;font-weight:bold;padding:12px;"
);

console.log(
    "%c Innovative Tech Solutions.",
    "color:#1677ff;font-size:14px;font-weight:bold;"
);

console.log(
    "Official Digital Profile - Oniovosa Jonathan Afituwho"
);

/* JAVASCRIPT INTERACTIONS */

.reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal.revealed {
    opacity: 1;
    transform: translateY(0);
}

.nav-links a.active {
    color: #1677ff;
}

.navbar.scrolled {
    box-shadow: 0 5px 25px rgba(7, 26, 53, 0.12);
      }
