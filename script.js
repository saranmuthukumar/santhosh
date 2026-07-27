/* ════════════════════════════════════════════
   SCRIPT — Santhosh Kumar R Portfolio
   ════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* Mark body so AOS CSS activates */
  document.body.classList.add('js-loaded');


  const glow = document.getElementById('cursorGlow');
  if (glow && window.innerWidth > 768) {
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  }

  /* ── Navbar scroll state ── */
  const nav = document.getElementById('navbar');
  const nls = document.querySelectorAll('.nl');
  const secs = document.querySelectorAll('section[id]');

  const onScroll = () => {
    nav.classList.toggle('stuck', window.scrollY > 40);
    let cur = '';
    secs.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) cur = s.id;
    });
    nls.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Mobile burger ── */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ── Smooth scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── AOS-lite (Intersection Observer) ── */
  const aosEls = document.querySelectorAll('[data-aos]');
  const aosObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.dataset.aosDelay || 0);
        setTimeout(() => entry.target.classList.add('aos-in'), delay);
        aosObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  aosEls.forEach(el => aosObs.observe(el));

  /* ── Works filter ── */
  const wfBtns = document.querySelectorAll('.wf');
  const workItems = document.querySelectorAll('.work-item');

  wfBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      wfBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      workItems.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hidden', !match);
        if (match) {
          item.style.animation = 'none';
          requestAnimationFrame(() => {
            item.style.animation = '';
          });
        }
      });
    });
  });

  /* ── Lightbox ── */
  const lb       = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImg');
  const lbCap    = document.getElementById('lbCaption');
  const lbTag    = document.getElementById('lbTag');
  const lbClose  = document.getElementById('lbClose');

  document.querySelectorAll('.wi-view').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      lbImg.src = btn.dataset.src;
      lbCap.textContent = btn.dataset.title;
      lbTag.textContent = btn.dataset.tag;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLb = () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  };
  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  /* ── Contact form ── */
  const form   = document.getElementById('contactForm');
  const cfBtn  = document.getElementById('cfSubmit');
  form.addEventListener('submit', e => {
    e.preventDefault();
    cfBtn.innerHTML = 'Sent! ✓';
    cfBtn.style.background = 'linear-gradient(135deg,#34d399,#059669)';
    cfBtn.style.boxShadow  = '0 4px 20px rgba(52,211,153,.3)';
    cfBtn.disabled = true;
    setTimeout(() => {
      cfBtn.innerHTML = 'Send Message <svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
      cfBtn.style.background = '';
      cfBtn.style.boxShadow  = '';
      cfBtn.disabled = false;
      form.reset();
    }, 3500);
  });

});
