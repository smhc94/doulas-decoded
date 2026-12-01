/* Doulas Decoded NYC
   JavaScript File: script.js
   Website Navigation and Interactive Features
*/

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. HAMBURGER NAVIGATION MENU
       ======================================== */

 	var menuButton = 
		  document.querySelector(".menu");

    var navigation = 
		  document.querySelector(".links");

    if (menuButton && navigation) {

        if (!navigation.id) {
            navigation.id = "site-navigation";
        }

        menuButton.setAttribute(
            "aria-controls",
            navigation.id
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        function closeMenu() {
            navigation.classList.remove("active");
            menuButton.classList.remove("active");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle(
                "active"
            );

            menuButton.classList.toggle(
                "active",
                isOpen
            );

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );
        });

        navigation.querySelectorAll("a").forEach(
            function (link) {

                link.addEventListener("click", closeMenu);

            }
        );

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        document.addEventListener("click", function (event) {

            if (
                !navigation.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                closeMenu();
            }

        });
    }


    /* ========================================
       2. SMOOTH SCROLLING
       ======================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.getElementById(
                targetId.substring(1)
            );

            if (targetElement) {

                event.preventDefault();

                const reduceMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                targetElement.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);
            }
        });
    });


    /* ========================================
       3. SCROLL REVEAL ANIMATIONS
       ======================================== */

    const animatedSections = document.querySelectorAll(
        ".reveal, .scroll-reveal"
    );

    if (
        animatedSections.length > 0 &&
        "IntersectionObserver" in window
    ) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        animatedSections.forEach(function (section) {

            revealObserver.observe(section);

        });

    } else {

        animatedSections.forEach(function (section) {

            section.classList.add("visible");

        });
    }


    /* ========================================
       4. DOULA TYPE IMAGE SLIDER
       ======================================== */

    const slider = document.querySelector(
        ".doula-slider, #doula-slider"
    );

    if (slider) {

        const slides = slider.querySelectorAll(
            ".doula-slide"
        );

        const nextButton = document.querySelector(
            ".slider-next, #slider-next"
        );

        const previousButton = document.querySelector(
            ".slider-prev, #slider-prev"
        );

        const slideCounter = document.querySelector(
            ".slide-counter, #slide-counter"
        );

        let currentSlide = 0;

        function showSlide(index) {

            if (slides.length === 0) {
                return;
            }

            currentSlide =
                (index + slides.length) % slides.length;

            slides.forEach(function (slide, slideIndex) {

                const isActive = slideIndex === currentSlide;

                slide.classList.toggle(
                    "active",
                    isActive
                );

                slide.hidden = !isActive;

                slide.setAttribute(
                    "aria-hidden",
                    String(!isActive)
                );

            });

            if (slideCounter) {

                slideCounter.textContent =
                    (currentSlide + 1) +
                    " of " +
                    slides.length;

            }
        }

        if (slides.length > 0) {

            showSlide(0);

            if (nextButton) {

                nextButton.addEventListener(
                    "click",
                    function () {

                        showSlide(currentSlide + 1);

                    }
                );
            }

            if (previousButton) {

                previousButton.addEventListener(
                    "click",
                    function () {

                        showSlide(currentSlide - 1);

                    }
                );
            }

            slider.addEventListener(
                "keydown",
                function (event) {

                    if (event.key === "ArrowRight") {

                        event.preventDefault();

                        showSlide(currentSlide + 1);

                    }

                    if (event.key === "ArrowLeft") {

                        event.preventDefault();

                        showSlide(currentSlide - 1);

                    }

                }
            );
        }
    }


    /* ========================================
       5. CLICKABLE DOULA TYPE DEFINITIONS
       ======================================== */

    const doulaButtons = document.querySelectorAll(
        "[data-doula-target]"
    );

    doulaButtons.forEach(function (button) {

        const targetId = button.getAttribute(
            "data-doula-target"
        );

        const definition = document.getElementById(
            targetId
        );

        if (!definition) {
            return;
        }

        if (!definition.hasAttribute("hidden")) {
            definition.hidden = true;
        }

        button.setAttribute(
            "aria-controls",
            targetId
        );

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        button.addEventListener("click", function () {

            const willOpen = definition.hidden;

            definition.hidden = !willOpen;

            button.setAttribute(
                "aria-expanded",
                String(willOpen)
            );

        });
    });


    /* ========================================
       6. CONTACT FORM VALIDATION
       ======================================== */

    const contactForm = document.querySelector(
        "#contact-form"
    );

    if (contactForm) {

        const formMessage = document.querySelector(
            "#form-message"
        );

        if (formMessage) {

            formMessage.setAttribute(
                "role",
                "status"
            );

            formMessage.setAttribute(
                "aria-live",
                "polite"
            );

        }

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                if (!contactForm.checkValidity()) {

                    contactForm.reportValidity();

                    if (formMessage) {

                        formMessage.textContent =
                            "Please complete the required fields before continuing.";

                    }

                    return;
                }

                if (formMessage) {

                    formMessage.textContent =
                        "Your form is complete! This is a demonstration form for Doulas Decoded NYC. Your information has not been sent or saved.";

                } else {

                    alert(
                        "Your form is complete. This is a demonstration only. No information has been sent or saved."
                    );

                }

                contactForm.reset();

            }
        );
    }


    /* ========================================
       7. FAQ ACCORDION
       ======================================== */

    const faqButtons = document.querySelectorAll(
        ".faq-question"
    );

    faqButtons.forEach(function (button, index) {

        let answer = null;

        const controlledId = button.getAttribute(
            "aria-controls"
        );

        if (controlledId) {

            answer = document.getElementById(
                controlledId
            );

        } else {

            answer = button.nextElementSibling;

        }

        if (!answer) {
            return;
        }

        if (!answer.id) {
            answer.id = "faq-answer-" + index;
        }

        answer.hidden = true;

        button.setAttribute(
            "aria-controls",
            answer.id
        );

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        button.addEventListener("click", function () {

            const isOpening = answer.hidden;

            answer.hidden = !isOpening;

            button.setAttribute(
                "aria-expanded",
                String(isOpening)
            );

        });

    });


    /* ========================================
       8. BACK TO TOP BUTTON
       ======================================== */

    const backToTopButton = document.querySelector(
        "#back-to-top, .back-to-top"
    );

    if (backToTopButton) {

        function updateBackToTop() {

            if (window.scrollY > 300) {

                backToTopButton.classList.add(
                    "show"
                );

            } else {

                backToTopButton.classList.remove(
                    "show"
                );

            }
        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

        backToTopButton.addEventListener(
            "click",
            function () {

                const reduceMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                window.scrollTo({
                    top: 0,
                    behavior: reduceMotion ? "auto" : "smooth"
                });

            }
        );
    }


    /* ========================================
       9. ACTIVE NAVIGATION LINK
       ======================================== */

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const navigationLinks = document.querySelectorAll(
        ".nav-links a, #nav-links a"
    );

    navigationLinks.forEach(function (link) {

        const linkPath = new URL(
            link.href,
            window.location.href
        ).pathname;

        const linkPage = linkPath.split("/").pop()
            || "index.html";

        if (linkPage === currentPage) {

            link.classList.add("current-page");

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            link.classList.remove("current-page");

            link.removeAttribute("aria-current");

        }

    });


    /* ========================================
       10. VIDEO ACCESSIBILITY SUPPORT
       ======================================== */

    const videos = document.querySelectorAll("video");

    videos.forEach(function (video) {

        video.setAttribute("controls", "");

        video.setAttribute(
            "playsinline",
            ""
        );

        video.addEventListener(
            "error",
            function () {

                console.warn(
                    "A video could not be loaded. Check the video file path."
                );

            }
        );
    });


    /* ========================================
       11. FOOTER COPYRIGHT YEAR
       ======================================== */

    const yearElement = document.querySelector(
        "#current-year"
    );

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

});

// JavaScript Document