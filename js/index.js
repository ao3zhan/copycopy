(function () {
    "use strict";

    var head = document.querySelector(".tqmnvz");
    var navList = document.querySelectorAll(".jvtqrs");
    var faqItems = document.querySelectorAll(".faqitem");
    var menuBtn = document.querySelector(".qmwtj");
    var nav = document.querySelector(".mczkfy");

    if (faqItems.length > 0 && !document.querySelector(".faqitem.isopen")) {
        faqItems[0].classList.add("isopen");
    }

    faqItems.forEach(function (item) {
        var trigger = item.querySelector(".faqq");
        trigger.addEventListener("click", function () {
            var isOpen = item.classList.contains("isopen");
            faqItems.forEach(function (other) {
                other.classList.remove("isopen");
            });
            if (!isOpen) {
                item.classList.add("isopen");
            }
        });
    });

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", function () {
            nav.classList.toggle("fkzsw");
        });

        navList.forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("fkzsw");
            });
        });
    }

    var sections = [];
    navList.forEach(function (link) {
        var href = link.getAttribute("href");
        if (href && href.charAt(0) === "#" && href.length > 1) {
            var target = document.querySelector(href);
            if (target) {
                sections.push({ link: link, target: target });
            }
        }
    });

    function onScroll() {
        var scrollY = window.pageYOffset || document.documentElement.scrollTop;

        if (head) {
            if (scrollY > 20) {
                head.classList.add("dzpwqt");
            } else {
                head.classList.remove("dzpwqt");
            }
        }

        var current = null;
        sections.forEach(function (pair) {
            if (pair.target.getBoundingClientRect().top <= 120) {
                current = pair.link;
            }
        });

        navList.forEach(function (link) {
            if (link.getAttribute("href") === "/") {
                return;
            }
            if (link === current) {
                link.classList.add("hxkfz");
            } else {
                link.classList.remove("hxkfz");
            }
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", onScroll);
    onScroll();

    var reveals = document.querySelectorAll(".prodcard, .advcard, .dlcard, .flowcard, .newscard, .revcard");
    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = "none";
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(function (el, i) {
            el.style.opacity = 0;
            el.style.transform = "translateY(16px)";
            el.style.transition = "opacity 0.55s ease " + (i % 4) * 0.06 + "s, transform 0.55s ease " + (i % 4) * 0.06 + "s";
            io.observe(el);
        });
    }
})();
