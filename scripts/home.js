(function initHome() {
  const caseCards = document.querySelectorAll('.case-card');
  if (caseCards.length) {
    const caseObserver = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observerInstance.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    caseCards.forEach((card) => caseObserver.observe(card));
  }

  const clientsTrack = document.getElementById('clientsTrack');
  if (!clientsTrack) return;

  const techs = [
    {
      name: 'Java',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>'
    },
    {
      name: 'Spring Boot',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>'
    },
    {
      name: 'Hibernate',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>'
    },
    {
      name: 'Maven',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>'
    },
    {
      name: 'Spring Security',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><circle cx="12" cy="14" r="1"></circle></svg>'
    },
    {
      name: 'JWT',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="3"></circle><circle cx="12" cy="12" r="3"></circle><circle cx="18" cy="12" r="3"></circle><line x1="9" y1="12" x2="9.01" y2="12"></line><line x1="15" y1="12" x2="15.01" y2="12"></line></svg>'
    },
    {
      name: 'BCrypt',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path><circle cx="12" cy="16.5" r="1.5"></circle></svg>'
    },
    {
      name: 'OAuth2',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>'
    },
    {
      name: 'React',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)"></ellipse><circle cx="12" cy="12" r="1.5"></circle></svg>'
    },
    {
      name: 'JavaScript',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18v18H3V3zm13.7 13.9c1.6 0 2.6-.8 2.6-2.2 0-1.4-.9-1.9-2.2-2.3l-.6-.2c-.7-.3-1-.5-1-1 0-.4.3-.8 1-.8.6 0 1 .3 1.3.8l1.4-.9c-.6-.9-1.5-1.4-2.7-1.4-1.6 0-2.5 1-2.5 2.2 0 1.2.7 1.8 2 2.2l.6.2c.8.3 1.2.6 1.2 1.1 0 .5-.4.9-1.2.9-.8 0-1.3-.4-1.6-1.1l-1.4.8c.6 1.1 1.6 1.7 3.1 1.7zm-6.2 0c.9 0 1.6-.4 2-1.1V9.5h-1.8v5.5c0 .7-.3 1.1-.9 1.1-.5 0-.8-.3-.9-.8l-1.5.8c.4 1.1 1.2 1.7 2.3 1.7z"/></svg>'
    },
    {
      name: 'HTML',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.19 4.132l1.455 16.294 6.347 1.761 6.362-1.763 1.456-16.292H4.19zm13.12 3.473l-.227 2.535H9.288l.228 2.535h7.32l-.65 7.25-4.195 1.163-4.186-1.162-.284-3.175h2.527l.142 1.588 1.8.486 1.802-.486.19-2.115H7.135l-.693-7.75h10.868z"/></svg>'
    },
    {
      name: 'CSS',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.19 4.132l1.455 16.294 6.347 1.761 6.362-1.763 1.456-16.292H4.19zm13.04 3.473l-.78 8.706-4.457 1.236-4.448-1.236-.284-3.175h2.527l.142 1.588 2.062.557 2.064-.557.34-3.799H7.228l-.227-2.535h9.497l.227-2.535H6.774l-.227-2.535h10.91l-.227 2.535z"/></svg>'
    },
    {
      name: 'JUnit',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
    },
    {
      name: 'Mockito',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"></path><path d="M12 11v11"></path><path d="m19 3-7 8-7-8Z"></path><circle cx="12" cy="5" r="1.5"></circle></svg>'
    },
    {
      name: 'Postman',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>'
    }
  ];

  const clientsHtml = techs.map((t) => `<span class="client">${t.icon}<span>${t.name}</span></span>`).join('');
  clientsTrack.innerHTML = clientsHtml + clientsHtml;
})();
