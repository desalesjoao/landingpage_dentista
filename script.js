(function () {
  'use strict';

  /* ============================================================
     RODAPÉ: ano atual
     ============================================================ */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================================
     HEADER: estado ao rolar + menu mobile
     ============================================================ */
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function onScroll() {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ============================================================
     CARROSSEL DE DEPOIMENTOS
     ============================================================ */
  var track = document.getElementById('carouselTrack');
  var dotsWrap = document.getElementById('carouselDots');
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');

  if (track && dotsWrap && prevBtn && nextBtn) {
    var slides = Array.prototype.slice.call(track.children);
    var current = 0;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'carousel__dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Ir para depoimento ' + (i + 1));
      dot.addEventListener('click', function () {
        goTo(i);
      });
      dotsWrap.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
      });
    }

    prevBtn.addEventListener('click', function () {
      goTo(current - 1);
    });
    nextBtn.addEventListener('click', function () {
      goTo(current + 1);
    });

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      var autoplay = setInterval(function () {
        goTo(current + 1);
      }, 6000);

      track.addEventListener('mouseenter', function () {
        clearInterval(autoplay);
      });
      track.addEventListener('touchstart', function () {
        clearInterval(autoplay);
      }, { passive: true });
    }

    goTo(0);
  }

  /* ============================================================
     ANIMAÇÕES DE ENTRADA (scroll reveal)
     ============================================================ */
  var revealTargets = document.querySelectorAll(
    '.treatment-card, .testimonial-card, .sobre__frame, .hero__frame, .section-title, .form'
  );

  if ('IntersectionObserver' in window) {
    revealTargets.forEach(function (el) {
      el.setAttribute('data-reveal', '');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }
})();