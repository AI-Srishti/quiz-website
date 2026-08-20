/* =========================================================
   TECHQUIZ WEBSITE JAVASCRIPT
========================================================= */


/* =========================================================
   NAVBAR ACTIVE LINK
========================================================= */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================================
   SMOOTH SCROLL
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
        "click",
        function (event) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

});


/* =========================================================
   COUNTER ANIMATION
========================================================= */

const counters =
    document.querySelectorAll(".counter");

let counterStarted = false;


function startCounters() {

    if (counterStarted) return;

    counterStarted = true;


    counters.forEach(counter => {

        const target =
            Number(
                counter.getAttribute("data-target")
            );

        let current = 0;

        const increment =
            target / 100;


        const updateCounter = () => {

            current += increment;

            if (current < target) {

                counter.innerText =
                    Math.floor(current).toLocaleString();

                requestAnimationFrame(
                    updateCounter
                );

            } else {

                counter.innerText =
                    target.toLocaleString() + "+";

            }

        };


        updateCounter();

    });

}


const statsSection =
    document.querySelector(".stats-section");


const counterObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startCounters();

                }

            });

        },
        {
            threshold: .4
        }
    );


if (statsSection) {

    counterObserver.observe(statsSection);

}


/* =========================================================
   COURSE FILTER
========================================================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const courseItems =
    document.querySelectorAll(".course-item");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter =
            button.getAttribute("data-filter");


        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        courseItems.forEach(item => {

            const category =
                item.getAttribute(
                    "data-category"
                );


            if (
                filter === "all" ||
                category === filter
            ) {

                item.style.display = "";

                setTimeout(() => {

                    item.style.opacity = "1";

                    item.style.transform =
                        "translateY(0)";

                }, 50);

            } else {

                item.style.opacity = "0";

                item.style.transform =
                    "translateY(15px)";

                setTimeout(() => {

                    item.style.display = "none";

                }, 250);

            }

        });

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".step-card, .course-card, .faculty-card, .testimonial-card, .quiz-type-card"
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity .6s ease, transform .6s ease";

});


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: .12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   QUIZ CARD HOVER EFFECT
========================================================= */

const quizCards =
    document.querySelectorAll(
        ".quiz-type-card"
    );


quizCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                (y - centerY) / 25;

            const rotateY =
                (centerX - x) / 25;


            card.style.transform =
                `perspective(700px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(700px) rotateX(0) rotateY(0)";

        }
    );

});


/* =========================================================
   CLOSE MOBILE NAVBAR AFTER CLICK
========================================================= */

const mobileLinks =
    document.querySelectorAll(
        ".navbar-nav .nav-link"
    );

const navbarCollapse =
    document.querySelector(
        ".navbar-collapse"
    );


mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (
            window.innerWidth < 992 &&
            navbarCollapse.classList.contains("show")
        ) {

            const bsCollapse =
                bootstrap.Collapse.getInstance(
                    navbarCollapse
                );

            if (bsCollapse) {

                bsCollapse.hide();

            }

        }

    });

});


/* =========================================================
   COURSE EXPLORE BUTTON
========================================================= */

const exploreButtons =
    document.querySelectorAll(
        ".course-bottom button"
    );


exploreButtons.forEach(button => {

    button.addEventListener("click", () => {

        const courseName =
            button.closest(".course-card")
                .querySelector("h4")
                .innerText;


        alert(
            "Quiz section for " +
            courseName +
            " will open here."
        );

    });

});


/* =========================================================
   PAGE LOAD ANIMATION
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);