(function initCommon() {
  const nav = document.getElementById('nav');
  if (nav) {
    const darkSections = Array.from(document.querySelectorAll('[data-dark-section], .cases'));
    let lastScrollY = window.scrollY;
    const scrollThreshold = 6;

    function updateNavTheme() {
      const probeY = nav.offsetHeight * 0.5;
      const onDark = darkSections.some((sec) => {
        const rect = sec.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });
      nav.classList.toggle('is-dark-mode', onDark);
    }

    window.addEventListener('scroll', () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const diff = currentScrollY - lastScrollY;

      if (currentScrollY <= 20) {
        nav.classList.remove('is-hidden');
        nav.classList.remove('is-scrolled');
      } else {
        nav.classList.toggle('is-scrolled', currentScrollY > 60);
        if (diff > scrollThreshold && currentScrollY > 80) {
          nav.classList.add('is-hidden');
        } else if (diff < -scrollThreshold) {
          nav.classList.remove('is-hidden');
        }
      }

      updateNavTheme();
      lastScrollY = currentScrollY;
    }, { passive: true });

    updateNavTheme();
  }

  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  const cursorText = cursor.querySelector('.cursor__text');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx;
  let cy = my;
  let hasMouseMoved = false;

  window.addEventListener('mousemove', (e) => {
    hasMouseMoved = true;
    mx = e.clientX;
    my = e.clientY;
  });

  function raf() {
    cx += (mx - cx) * 0.9;
    cy += (my - cy) * 0.9;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(raf);
  }
  raf();

  function bindCursorTargets(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-hover]').forEach((el) => {
      if (el.dataset.hoverBound) return;
      el.dataset.hoverBound = '1';
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });

    scope.querySelectorAll('[data-cursor]').forEach((el) => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('mouseenter', () => {
        if (cursorText) cursorText.textContent = el.dataset.cursor;
        cursor.classList.add('is-label');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-label');
      });
    });
  }

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-label', 'is-hover');
  });

  window.addEventListener('scroll', () => {
    if (!hasMouseMoved) return;
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('is-open')) return;

    const under = document.elementFromPoint(mx, my);
    const labelTarget = under ? under.closest('[data-cursor]') : null;
    if (labelTarget) {
      if (cursorText) cursorText.textContent = labelTarget.dataset.cursor;
      cursor.classList.add('is-label');
    } else {
      cursor.classList.remove('is-label');
    }
    cursor.classList.toggle('is-hover', Boolean(under && under.closest('[data-hover]')));
  }, { passive: true });

  bindCursorTargets(document);

  window.AppCursor = {
    bind: bindCursorTargets,
    clearLabel: () => cursor.classList.remove('is-label')
  };
})();
