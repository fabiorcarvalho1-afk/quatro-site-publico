(() => {
  'use strict';
  const hosts = ['quatrofolhasgastronomia.com.br', 'www.quatrofolhasgastronomia.com.br', 'rascunho.quatrofolhasgastronomia.com.br', 'rascunho-quatro-folhas.onrender.com', 'localhost', '127.0.0.1'];
  const page = (location.pathname.split('/').filter(Boolean).pop() || 'index').replace(/\.html$/, '');
  const courses = [
    { page: 'chef-profissional', name: 'Chef Profissional', label: 'Formação em gastronomia' },
    { page: 'confeitaria-profissional', name: 'Confeitaria Profissional', label: 'Formação em confeitaria' },
    { page: 'chef-avancado', name: 'Chef Avançado', label: 'Práticas gastronômicas' },
  ];
  const generalPages = ['index', 'a-escola', 'cursos', 'cursos-profissionalizantes'];
  if (!hosts.includes(location.hostname) || (!generalPages.includes(page) && !courses.some(course => course.page === page)) || window.__qfMarchNoticeInstalled) return;
  window.__qfMarchNoticeInstalled = true;
  const expiresAt = Date.parse('2027-01-01T00:00:00-03:00');
  const key = 'qf_march_2027_special_2026_notice_day';
  const today = () => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  const storages = () => {
    const available = [];
    for (const name of ['localStorage', 'sessionStorage']) {
      try { available.push(window[name]); } catch { /* Browsing remains available when storage is blocked. */ }
    }
    return available;
  };
  function seenToday() {
    return storages().some(storage => { try { return storage.getItem(key) === today(); } catch { return false; } });
  }
  function remember() {
    for (const storage of storages()) { try { storage.setItem(key, today()); } catch { /* No tracking or account data is stored. */ } }
  }
  if (Date.now() >= expiresAt || seenToday()) return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('./march-2027.css?v=20261212-2', document.currentScript?.src || location.href).href;
  style.addEventListener('load', () => {
    const deadline = Date.now() + 120_000;
    const attempt = () => {
      if (seenToday() || Date.now() >= expiresAt || Date.now() > deadline) return;
      const active = document.activeElement;
      const interacting = active?.closest('form') || active?.matches('input, select, textarea, [contenteditable="true"]');
      if (document.hidden || document.querySelector('.cookie-notice, dialog[open], [aria-modal="true"], .site-header.is-open') || interacting) {
        window.setTimeout(attempt, 1000);
        return;
      }
      show();
    };
    window.setTimeout(attempt, 4000);
  }, { once: true });
  document.head.appendChild(style);

  function show() {
    const specific = courses.find(course => course.page === page);
    const visible = specific ? [specific] : courses;
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.className = 'qf-march-popup';
    dialog.setAttribute('aria-labelledby', 'qf-march-title');
    dialog.setAttribute('aria-describedby', 'qf-march-description');
    dialog.innerHTML = `
      <button class="qf-march-close" type="button" aria-label="Fechar aviso de novas turmas"><span aria-hidden="true">×</span></button>
      <div class="qf-march-heading">
        <span class="qf-march-eyebrow">Sua oportunidade é agora</span>
        <h2 id="qf-march-title">Matricule-se ainda em <span>2026</span></h2>
        <p class="qf-march-offer">com condições super especiais.</p>
        <p id="qf-march-description">Garanta sua matrícula agora e comece sua formação em <strong>março/27.</strong></p>
      </div>
      <div class="qf-march-courses">${visible.map(course => `
        <a class="qf-march-course" data-course="${course.page}" href="https://wa.me/5511947781922?text=${encodeURIComponent(`Olá! Quero aproveitar as condições super especiais para me matricular ainda em 2026 no curso ${course.name}, com início em março/27. Pode me informar as condições?`)}" target="_blank" rel="noopener noreferrer">
          <span><strong>${course.name}</strong><span class="qf-march-link-label">Quero aproveitar as condições</span></span>
          <span class="qf-march-arrow" aria-hidden="true">↗</span>
        </a>`).join('')}
      </div>
      <button class="qf-march-later" type="button">Continuar navegando</button>`;
    dialog.querySelector('.qf-march-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.qf-march-later').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    document.body.appendChild(dialog);
    try { dialog.showModal(); remember(); } catch { dialog.remove(); }
  }
})();
