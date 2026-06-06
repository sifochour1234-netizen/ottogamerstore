/* ============================================
   OTTO GAMER STORE — JavaScript V2
   ============================================ */

(function () {
    'use strict';

    var header = document.getElementById('header');
    var nav = document.getElementById('nav');
    var menuToggle = document.getElementById('menuToggle');
    var navLinks = document.querySelectorAll('.nav-link');
    var revealElements = document.querySelectorAll('.reveal');
    var heroParticlesContainer = document.getElementById('heroParticles');

    /* ---------- MOBILE MENU ---------- */
    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeMenu);

    function openMenu() {
        menuToggle.classList.add('open');
        nav.classList.add('open');
        overlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menuToggle.classList.remove('open');
        nav.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', function () {
        nav.classList.contains('open') ? closeMenu() : openMenu();
    });

    navLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    /* ---------- HEADER SCROLL ---------- */
    function onScroll() {
        header.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 50);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- ACTIVE NAV ---------- */
    var sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        var scrollY = window.scrollY || window.pageYOffset;
        var offset = 150;

        sections.forEach(function (section) {
            var top = section.offsetTop - offset;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    /* ---------- SMOOTH SCROLL ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                window.scrollTo({
                    top: target.offsetTop - header.offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ---------- SCROLL REVEAL ---------- */
    function revealOnScroll() {
        var windowHeight = window.innerHeight;

        revealElements.forEach(function (el) {
            if (el.classList.contains('visible')) return;

            var rect = el.getBoundingClientRect();
            if (rect.top < windowHeight - 60) {
                var delay = parseInt(el.getAttribute('data-delay')) || 0;
                setTimeout(function () {
                    el.classList.add('visible');
                }, delay);
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll, { passive: true });
    window.addEventListener('resize', revealOnScroll, { passive: true });
    revealOnScroll();

    /* ---------- HERO PARTICLES ---------- */
    var colors = ['#7b2cff', '#ff173d', '#18f0ff'];

    for (var i = 0; i < 30; i++) {
        var p = document.createElement('div');
        p.className = 'hero-particle';

        var size = Math.random() * 3 + 1;
        var color = colors[Math.floor(Math.random() * colors.length)];

        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 8 + 6) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        p.style.background = color;
        p.style.boxShadow = '0 0 ' + (size * 3) + 'px ' + color;

        heroParticlesContainer.appendChild(p);
    }

    /* ---------- CARD 3D TILT ---------- */
    if (window.innerWidth > 768) {
        document.querySelectorAll('.product-card').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var cx = rect.width / 2;
                var cy = rect.height / 2;

                var rx = ((y - cy) / cy) * -2;
                var ry = ((x - cx) / cx) * 2;

                card.style.transform = 'translateY(-6px) perspective(800px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
            });

            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }

    /* ---------- LOAD REVEAL ---------- */
    window.addEventListener('load', function () {
        setTimeout(function () {
            document.querySelectorAll('.hero .reveal').forEach(function (el) {
                el.classList.add('visible');
            });
        }, 200);
    });

})();