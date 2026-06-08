/* =====================================================
   JULIA FREITAS — JavaScript v2.0
   Mobile-fixed, rich animations, no bugs
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const isMobile = () => window.innerWidth <= 768;
  const isTouch  = () => window.matchMedia('(hover: none)').matches;

  // ========== NAVBAR SCROLL ==========
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ========== MOBILE MENU (com overlay) ==========
  const navToggle  = document.getElementById('navToggle');
  const navLinks   = document.getElementById('navLinks');

  // Cria overlay ao abrir menu
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  const openMenu = () => {
    navLinks.classList.add('open');
    navToggle.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fecha menu ao pressionar ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // ========== REVEAL OBSERVER (múltiplos tipos) ==========
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObs.observe(el));

  // ========== COUNTER ANIMATION ==========
  const counters = document.querySelectorAll('.stat-number');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      let start    = null;
      const dur    = 1800;

      const step = (ts) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / dur, 1);
        const ease     = 1 - Math.pow(1 - progress, 3); // ease out cubic
        el.textContent = Math.round(ease * target).toLocaleString('pt-BR');
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => countObs.observe(c));

  // ========== PARALLAX HERO (apenas desktop) ==========
  // No mobile, o parallax causava o "trem preto" — desabilitado
  if (!isTouch() && !isMobile()) {
    const heroImg = document.querySelector('.hero-image');
    let ticking   = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroH   = window.innerHeight;
        if (scrollY < heroH && heroImg) {
          heroImg.style.transform = `translateY(${scrollY * 0.25}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }, { passive: true });
  }

  // ========== PORTFOLIO FILTER ==========
  const filterBtns     = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  // Inicializa todos visíveis
  portfolioItems.forEach(item => {
    item.classList.add('show');
    item.style.opacity = '1';
    item.style.transform = 'scale(1)';
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      portfolioItems.forEach((item, i) => {
        const matches = filter === 'all' || item.dataset.category === filter;

        if (!matches) {
          item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          item.style.opacity    = '0';
          item.style.transform  = 'scale(0.94)';
          setTimeout(() => item.classList.remove('show'), 250);
        } else {
          item.classList.add('show');
          item.style.transition = 'none';
          item.style.opacity    = '0';
          item.style.transform  = 'scale(0.94)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              item.style.transition = `opacity 0.4s ${i * 60}ms ease, transform 0.4s ${i * 60}ms ease`;
              item.style.opacity    = '1';
              item.style.transform  = 'scale(1)';
            });
          });
        }
      });
    });
  });

  // ========== FORM SUBMIT → WhatsApp ==========
  const form = document.getElementById('orcamentoForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome     = document.getElementById('nome').value.trim();
      const email    = document.getElementById('email').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const tipo     = document.getElementById('tipo').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !email || !tipo || !mensagem) {
        showMsg('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
      }

      const tipos = {
        ensaio: 'Ensaio Fotográfico', campanha: 'Campanha Publicitária',
        catalogo: 'Catálogo de Moda', ecommerce: 'E-commerce',
        evento: 'Evento / Desfile', outro: 'Outro'
      };

      const txt = `Olá Julia! 👋\n\nTenho interesse em contratar seus serviços.\n\n*Nome/Empresa:* ${nome}\n*E-mail:* ${email}${telefone ? `\n*Telefone:* ${telefone}` : ''}\n*Tipo de Trabalho:* ${tipos[tipo] || tipo}\n\n*Detalhes do Projeto:*\n${mensagem}\n\nAguardo seu retorno! 🌟`;

      window.open(`https://wa.me/5564999553594?text=${encodeURIComponent(txt)}`, '_blank');
      showMsg('Redirecionando para WhatsApp... ✓', 'success');
      form.reset();
    });
  }

  function showMsg(msg, type) {
    let el = document.getElementById('formMsg');
    if (!el) {
      el = document.createElement('div');
      el.id = 'formMsg';
      el.style.cssText = 'margin-top:1rem;padding:.75rem 1rem;border-radius:4px;font-size:.84rem;font-weight:500;transition:all .3s;';
      form.appendChild(el);
    }
    el.textContent = msg;
    el.style.background = type === 'success' ? 'rgba(37,211,102,.1)'  : 'rgba(255,80,80,.1)';
    el.style.color      = type === 'success' ? '#25D366' : '#ff5050';
    el.style.border     = `1px solid ${type === 'success' ? 'rgba(37,211,102,.3)' : 'rgba(255,80,80,.3)'}`;
    setTimeout(() => el?.remove(), 4500);
  }

  // ========== 3D TILT — apenas desktop sem touch ==========
  if (!isTouch()) {
    document.querySelectorAll('.exp-card, .dep-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width  - 0.5) * 5;
        const y = ((e.clientY - r.top)  / r.height - 0.5) * 5;
        card.style.transform = `perspective(700px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // ========== ACTIVE NAV HIGHLIGHT ==========
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link:not(.nav-cta)');

  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navAnchors.forEach(link => {
        const active = link.getAttribute('href') === `#${id}`;
        link.style.color = active ? 'rgba(201,169,110,1)' : '';
      });
    });
  }, { threshold: 0.4 }).observe;

  // versão corrigida
  const navSectionObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${entry.target.id}`
          ? 'rgba(201,169,110,1)'
          : '';
      });
    });
  }, { threshold: 0.35 });
  sections.forEach(s => navSectionObs.observe(s));

  // ========== CURSOR GLOW (apenas desktop) ==========
  if (!isTouch() && window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position:fixed; width:280px; height:280px; border-radius:50%;
      background:radial-gradient(circle, rgba(201,169,110,0.055) 0%, transparent 70%);
      pointer-events:none; z-index:9000;
      transform:translate(-50%,-50%);
      transition:left .08s, top .08s, opacity .3s;
      top:0; left:0;`;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
    document.addEventListener('mouseleave', () => glow.style.opacity = '0');
    document.addEventListener('mouseenter', () => glow.style.opacity = '1');
  }

  // ========== TYPING EFFECT NA HERO BADGE ==========
  const badge = document.querySelector('.hero-badge');
  if (badge) {
    const text = badge.textContent.trim();
    badge.textContent = '';
    let i = 0;
    const type = () => {
      if (i <= text.length) {
        badge.textContent = text.slice(0, i);
        i++;
        setTimeout(type, 60);
      }
    };
    setTimeout(type, 700); // começa após hero carregar
  }

  // ========== MAGNETIC BUTTONS ==========
  if (!isTouch()) {
    document.querySelectorAll('.btn-primary').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r  = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width  / 2) * 0.3;
        const dy = (e.clientY - r.top  - r.height / 2) * 0.3;
        btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ========== SCROLL PROGRESS BAR ==========
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position:fixed; top:0; left:0; height:2px; width:0%;
    background:linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light));
    z-index:9999; transition:width .1s; pointer-events:none;`;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(scrolled / maxScroll) * 100}%`;
  }, { passive: true });

  // ========== PORTFOLIO CARD TOUCH (mobile: toque abre overlay) ==========
  if (isTouch()) {
    document.querySelectorAll('.portfolio-card').forEach(card => {
      card.addEventListener('click', () => {
        // fecha todos os outros
        document.querySelectorAll('.portfolio-card').forEach(c => {
          if (c !== card) c.classList.remove('touch-active');
        });
        card.classList.toggle('touch-active');
      });
    });
  }

  // ========== ANIMAÇÃO DE ENTRADA DAS FOTOS DA STRIP ==========
  const stripImgs = document.querySelectorAll('.strip-track img');
  const stripObs  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelector('.photo-strip').style.opacity = '1';
        stripObs.disconnect();
      }
    });
  }, { threshold: 0.2 });
  const strip = document.querySelector('.photo-strip');
  if (strip) {
    strip.style.opacity = '0';
    strip.style.transition = 'opacity 0.6s ease';
    stripObs.observe(strip);
  }

});
