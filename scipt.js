// ======================================
// SHOPIFY LANDING PAGE JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    /*========================
      ELEMENTS
    ========================*/

    const header = document.querySelector(".header");
    const topBtn = document.getElementById("scrollTop");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav a");

    /*========================
      STICKY HEADER +
      SCROLL TOP +
      ACTIVE NAVIGATION
    ========================*/

    function handleScroll() {

        const scrollY = window.scrollY;

        // Sticky Header
        if (header) {
            header.classList.toggle("sticky", scrollY > 80);
        }

        // Scroll Top Button
        if (topBtn) {
            topBtn.classList.toggle("show", scrollY > 300);
        }

        // Active Navigation
        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 180;
            const height = section.offsetHeight;

            if (scrollY >= top && scrollY < top + height) {
                current = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${current}`
            );

        });

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();


    /*========================
      SMOOTH SCROLL
    ========================*/

    navLinks.forEach(link => {

        link.addEventListener("click", e => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /*========================
      SCROLL REVEAL
    ========================*/

    const revealElements = document.querySelectorAll(
        ".feature-card, .promo-card, .product-card, .hero-content, .hero-image, .featured-content, .featured-image"
    );

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);

        });

    }, {
        threshold: 0.2
    });

    revealElements.forEach(element => {

        element.classList.add("hidden");
        revealObserver.observe(element);

    });


    /*========================
      PRODUCT 3D EFFECT
    ========================*/

    if (window.innerWidth > 992) {

        document.querySelectorAll(".product-card").forEach(card => {

            card.addEventListener("mousemove", e => {

                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateX = -(y - rect.height / 2) / 30;
                const rotateY = (x - rect.width / 2) / 30;

                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                    `;

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform = "";

            });

        });

    }


    /*========================
      ADD TO CART
    ========================*/

    document.querySelectorAll(".product-card .button").forEach(button => {

        button.addEventListener("click", e => {

            e.preventDefault();

            if (button.dataset.loading) return;

            button.dataset.loading = "true";

            const original = button.innerHTML;

            button.innerHTML =
                "<i class='bx bx-check'></i> Added";

            button.style.background = "#10b981";

            setTimeout(() => {

                button.innerHTML = original;
                button.style.background = "";
                delete button.dataset.loading;

            }, 1800);

        });

    });


    /*========================
      SCROLL TO TOP
    ========================*/

    if (topBtn) {

        topBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});