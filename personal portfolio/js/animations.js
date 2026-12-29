(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phrases = ['Frontend Developer', 'Aspiring Full Stack Developer'];
  const typingTarget = document.querySelector('#typing-text');

  document.body.classList.add('is-loading');
  const finishLoading = () => {
    if (document.body.classList.contains('is-loaded')) return;
    document.body.classList.add('is-loaded');
    document.body.classList.remove('is-loading');
  };
  window.setTimeout(finishLoading, 700);
  if (document.readyState === 'complete') finishLoading();
  else window.addEventListener('load', finishLoading, { once: true });

  if (typingTarget && !reducedMotion) {
    let phraseIndex = 0;
    let letterIndex = phrases[0].length;
    let deleting = true;
    const typeNext = () => {
      const phrase = phrases[phraseIndex];
      letterIndex += deleting ? -1 : 1;
      typingTarget.textContent = phrase.slice(0, letterIndex);
      if (deleting && letterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      } else if (!deleting && letterIndex >= phrases[phraseIndex].length) {
        deleting = true;
        window.setTimeout(typeNext, 1800);
        return;
      }
      window.setTimeout(typeNext, deleting ? 45 : 76);
    };
    window.setTimeout(typeNext, 1800);
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    document.body.classList.add('has-gsap');
    gsap.fromTo('.hero-copy > *',
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: .85, stagger: .1, ease: 'power3.out', delay: .12 }
    );
    gsap.fromTo('.portrait-frame',
      { autoAlpha: 0, y: 34, scale: .97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out', delay: .28 }
    );
    gsap.to('.hero-art', {
      y: 18,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });
    gsap.utils.toArray('.reveal').forEach((item) => {
      gsap.fromTo(item,
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: .78,
          ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 88%', once: true }
        }
      );
    });
  } else if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const cursor = document.querySelector('.custom-cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    document.addEventListener('pointermove', (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add('is-visible');
    });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
    document.querySelectorAll('a, button, input, textarea').forEach((element) => {
      element.addEventListener('pointerenter', () => cursor.classList.add('is-hovering'));
      element.addEventListener('pointerleave', () => cursor.classList.remove('is-hovering'));
    });
  }
})();
