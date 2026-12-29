(() => {
  const root = document.documentElement;
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  const themeButton = document.querySelector('.theme-toggle');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const toast = document.querySelector('#toast');
  let toastTimer;

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 4200);
  };

  const themeKey = 'irshad-portfolio-theme-warm';
  const storedTheme = localStorage.getItem(themeKey);
  root.dataset.theme = storedTheme === 'dark' ? 'dark' : 'light';
  const updateThemeButton = () => {
    const isLight = root.dataset.theme === 'light';
    themeButton.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);
  };
  updateThemeButton();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem(themeKey, root.dataset.theme);
    updateThemeButton();
  });

  const closeMenu = () => {
    menu.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  };
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    menu.classList.toggle('is-open', !isOpen);
  });
  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const setActiveSection = () => {
    document.querySelector('.site-header').classList.toggle('is-scrolled', window.scrollY > 24);
    const marker = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0]?.id;
    sections.forEach((section) => {
      if (section.offsetTop <= marker) current = section.id;
    });
    navLinks.forEach((link) => {
      const active = link.hash === `#${current}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('#progress-bar').style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  };
  window.addEventListener('scroll', setActiveSection, { passive: true });
  window.addEventListener('resize', setActiveSection);
  setActiveSection();

  document.querySelectorAll('.filter-button').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('.filter-button').forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.project-card').forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
    });
  });

  document.querySelectorAll('.placeholder-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showToast(link.dataset.message || 'Replace this placeholder with your real contact link.');
    });
  });
  document.querySelectorAll('.project-placeholder').forEach((button) => {
    button.addEventListener('click', () => showToast(button.dataset.message));
  });
  document.querySelector('.resume-trigger').addEventListener('click', () => {
    showToast('Resume placeholder: add your PDF in assets/resume/ and update this button link.');
  });

  const form = document.querySelector('#contact-form');
  const feedback = document.querySelector('#form-feedback');
  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.removeAttribute('aria-invalid');
      feedback.textContent = '';
      feedback.classList.remove('error');
    });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...form.querySelectorAll('input, textarea')];
    const invalidField = fields.find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.setAttribute('aria-invalid', 'true');
      feedback.textContent = invalidField.validationMessage;
      feedback.classList.add('error');
      invalidField.focus();
      return;
    }
    const formData = new FormData(form);
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const subject = String(formData.get('subject') || '');
    const message = String(formData.get('message') || '');
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    feedback.classList.remove('error');
    feedback.textContent = 'Your email app should open with a draft. Review it and press Send.';
    window.location.href = `mailto:parsaniirshad358@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  document.querySelector('#current-year').textContent = new Date().getFullYear();
})();
