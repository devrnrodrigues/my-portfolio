(function initProjectPage() {
  const ICONS = window.PROJECTS_ICONS || {};
  const PROJECTS = window.PROJECTS_DATA || [];
  if (!PROJECTS.length) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  let currentIdx = PROJECTS.findIndex((p) => p.id === requestedId);
  if (currentIdx === -1) currentIdx = 0;

  const project = PROJECTS[currentIdx];

  document.title = `${project.title} | Renan Rodrigues`;
  const pageUrl = `https://www.devrenanrodrigues.com/projeto.html?id=${project.id}`;
  const canonicalEl = document.getElementById('canonicalLink');
  if (canonicalEl) canonicalEl.href = pageUrl;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', project.lead);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', `${project.title} | Renan Rodrigues`);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', project.lead);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', pageUrl);
  document.documentElement.style.setProperty('--g1', project.g1);
  document.documentElement.style.setProperty('--g2', project.g2);

  document.getElementById('projectIndex').textContent = project.indexLabel;
  document.getElementById('projectTitle').textContent = project.title;
  document.getElementById('projectLead').textContent = project.lead;
  document.getElementById('projectRepoBtn').href = project.repoUrl;
  document.getElementById('projectRepoLabel').textContent = project.repoLabel || 'Ver repositório';

  const secondaryRepoBtn = document.getElementById('projectSecondaryRepoBtn');
  if (project.secondaryRepoUrl) {
    secondaryRepoBtn.href = project.secondaryRepoUrl;
    document.getElementById('projectSecondaryRepoLabel').textContent = project.secondaryRepoLabel || 'Repositório Frontend';
    secondaryRepoBtn.classList.remove('is-hidden-action');
  } else {
    secondaryRepoBtn.classList.add('is-hidden-action');
  }

  document.getElementById('metaRole').textContent = project.role;
  document.getElementById('metaYear').textContent = project.year;
  document.getElementById('metaCategory').textContent = project.category;
  document.getElementById('metaStack').textContent = project.stackSummary;

  if (project.galleryNote) {
    document.getElementById('galleryNote').textContent = project.galleryNote;
  }
  if (project.archNote) {
    document.getElementById('archNote').textContent = project.archNote;
  }

  document.querySelectorAll('[data-project-tab]').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.projectTab === project.id);
  });

  const coverImg = document.getElementById('projectCover');
  coverImg.src = project.cover.src;
  coverImg.alt = project.title;
  document.getElementById('projectCoverCaption').textContent = project.cover.caption;

  document.getElementById('overviewParagraphs').innerHTML = project.overview
    .map((p) => `<p>${p}</p>`)
    .join('');

  document.getElementById('metricsGrid').innerHTML = project.metrics
    .map((m) => `
      <div class="metric-card">
        <span class="metric-card__value">${m.value}</span>
        <span class="metric-card__label">${m.label}</span>
      </div>
    `)
    .join('');

  const galleryItems = [
    { src: project.cover.src, caption: `${project.title}: ${project.cover.caption}` }
  ];

  function registerGalleryItem(src, caption) {
    const idx = galleryItems.length;
    galleryItems.push({ src, caption });
    return idx;
  }

  const screensHtml = project.gallery.map((block) => {
    if (block.type === 'wide') {
      const lbIdx = registerGalleryItem(block.src, `${block.num} · ${block.title}: ${block.desc}`);
      return `
        <figure class="shot-block reveal">
          <div class="shot-frame shot-frame--featured" data-lightbox-index="${lbIdx}" data-cursor="Ampliar" data-hover>
            <img src="${block.src}" alt="${project.title}: ${block.title}" loading="lazy" />
          </div>
          <figcaption class="shot-meta">
            <span class="shot-meta__title">
              <span class="shot-meta__num">${block.num}</span>
              <span>${block.title}</span>
            </span>
            <p class="shot-meta__desc">${block.desc}</p>
          </figcaption>
        </figure>
      `;
    }

    if (block.type === 'split') {
      const cards = block.items.map((item) => {
        const lbIdx = registerGalleryItem(item.src, `${item.num} · ${item.title}: ${item.desc}`);
        return `
          <figure class="shot-block reveal">
            <div class="shot-frame shot-frame--split" data-lightbox-index="${lbIdx}" data-cursor="Ampliar" data-hover>
              <img src="${item.src}" alt="${project.title}: ${item.title}" loading="lazy" />
            </div>
            <figcaption class="shot-meta">
              <span class="shot-meta__title">
                <span class="shot-meta__num">${item.num}</span>
                <span>${item.title}</span>
              </span>
              <p class="shot-meta__desc">${item.desc}</p>
            </figcaption>
          </figure>
        `;
      }).join('');
      return `<div class="screens-split">${cards}</div>`;
    }

    if (block.type === 'spotlight') {
      const lbIdx = registerGalleryItem(block.src, `${block.num} · ${block.title}: ${block.desc}`);
      const bulletsHtml = (block.bullets || []).map((b) => `<li>${b}</li>`).join('');
      return `
        <div class="spotlight-row reveal">
          <div class="shot-frame shot-frame--split" data-lightbox-index="${lbIdx}" data-cursor="Ampliar" data-hover>
            <img src="${block.src}" alt="${project.title}: ${block.title}" loading="lazy" />
          </div>
          <div class="spotlight-copy">
            <span class="section-index">${block.eyebrow}</span>
            <h3>${block.title}</h3>
            <p>${block.desc}</p>
            <ul class="spotlight-list">${bulletsHtml}</ul>
          </div>
        </div>
      `;
    }

    if (block.type === 'mobile-trio') {
      const phonesHtml = block.phones.map((phone) => {
        const lbIdx = registerGalleryItem(phone.src, `${block.num} · ${block.title}: ${phone.label}`);
        return `
          <div class="phone-card" data-lightbox-index="${lbIdx}" data-cursor="Ampliar" data-hover>
            <div class="phone-bezel">
              <img src="${phone.src}" alt="${project.title}: ${phone.label}" loading="lazy" />
            </div>
            <span class="phone-card__label">${phone.label}</span>
          </div>
        `;
      }).join('');
      return `
        <figure class="shot-block reveal">
          <div class="mobile-stage">
            <div class="mobile-stage__grid">${phonesHtml}</div>
          </div>
          <figcaption class="shot-meta">
            <span class="shot-meta__title">
              <span class="shot-meta__num">${block.num}</span>
              <span>${block.title}</span>
            </span>
            <p class="shot-meta__desc">${block.desc}</p>
          </figcaption>
        </figure>
      `;
    }

    return '';
  }).join('');

  const screensStack = document.getElementById('screensStack');
  screensStack.innerHTML = screensHtml;

  document.getElementById('archGrid').innerHTML = project.architecture
    .map((item) => `
      <article class="arch-card">
        <div class="arch-card__head">
          <div class="arch-card__icon">${ICONS[item.icon] || ICONS.layers}</div>
          <div>
            <span class="arch-card__tag">${item.tag}</span>
            <h3>${item.title}</h3>
          </div>
        </div>
        <p>${item.text}</p>
      </article>
    `)
    .join('');

  document.getElementById('stackStrip').innerHTML =
    '<span class="stack-strip__label">Tecnologias</span>' +
    project.tags.map((t) => `<span class="tag-light">${t}</span>`).join('');

  if (window.AppCursor) {
    window.AppCursor.bind(screensStack);
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let activeLightIdx = 0;

  function renderLightbox() {
    const item = galleryItems[activeLightIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${activeLightIdx + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index) {
    activeLightIdx = index;
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (window.AppCursor) window.AppCursor.clearLabel();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(Number(el.dataset.lightboxIndex));
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    activeLightIdx = (activeLightIdx - 1 + galleryItems.length) % galleryItems.length;
    renderLightbox();
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    activeLightIdx = (activeLightIdx + 1) % galleryItems.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      activeLightIdx = (activeLightIdx - 1 + galleryItems.length) % galleryItems.length;
      renderLightbox();
    }
    if (e.key === 'ArrowRight') {
      activeLightIdx = (activeLightIdx + 1) % galleryItems.length;
      renderLightbox();
    }
  });

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();
