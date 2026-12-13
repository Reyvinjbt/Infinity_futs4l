(function(){
  const seasonOneSectionIds = [
    'equipo',
    'tecnico',
    'partidos-vuelta-1',
    'partidos-vuelta-2',
    'cuartos',
    'semis',
    'resumen-temporada',
    'estadisticas',
    'goles',
    'goles-playoffs',
    'redes'
  ];
  const seasonSelector = document.getElementById('season-selector');

  seasonOneSectionIds.forEach(id => {
    const section = document.getElementById(id);
    if(section) section.dataset.season = '1';
  });

  const seasonTwoSection = document.getElementById('temporada-2');
  if(seasonTwoSection) seasonTwoSection.dataset.season = '2';

  function updateSeason(season, shouldScroll){
    document.querySelectorAll('section[id]').forEach(section => {
      section.hidden = section.dataset.season !== season;
    });

    document.querySelectorAll('.main-nav .nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if(!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      const belongsToSeason = target && target.dataset.season === season;
      link.hidden = href === '#temporada-2'
        ? season !== '2'
        : !belongsToSeason && href !== '#redes';

      if(belongsToSeason || (href === '#redes' && season === '1')) {
        link.removeAttribute('aria-hidden');
      } else {
        link.setAttribute('aria-hidden', 'true');
      }
    });

    document.body.dataset.season = season;

    if(shouldScroll){
      const targetId = season === '1' ? 'equipo' : 'temporada-2';
      const target = document.getElementById(targetId);
      if(target){
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 84,
          behavior: 'smooth'
        });
      }
    }
  }

  if(seasonSelector){
    seasonSelector.addEventListener('change', () => {
      updateSeason(seasonSelector.value, true);
    });
  }

  updateSeason('1', false);

  const matchDate = new Date('2026-10-23T16:00:00');
  const pillText = document.getElementById('pill-text');
  const nextMatchText = document.querySelector('.next-match');
  const countPill = document.getElementById('count-pill');

  function pad(n){ return String(n).padStart(2,'0'); }

  function updateCountdown(){
    const now = new Date();
    let diff = matchDate - now;

    if (diff <= 0){
      if(pillText) pillText.textContent = 'TEMPORADA 2 · EN CURSO';
      if(nextMatchText) nextMatchText.innerHTML = 'Próximo capítulo: <strong>Temporada 2</strong>';
      if(countPill) countPill.classList.remove('active');
      return;
    }

    const days = Math.floor(diff / (1000*60*60*24));
    diff -= days * (1000*60*60*24);

    const hours = Math.floor(diff / (1000*60*60));
    diff -= hours * (1000*60*60);

    const minutes = Math.floor(diff / (1000*60));
    diff -= minutes * (1000*60);

    const seconds = Math.floor(diff / 1000);

    if(pillText) pillText.textContent = `${days} DÍAS ${pad(hours)}:${pad(minutes)}:${pad(seconds)} para la próxima temporada`;
    if(nextMatchText) nextMatchText.innerHTML = 'Próximo capítulo: <strong>Coming Soon</strong>';
    if(countPill) countPill.classList.add('active');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  document.querySelectorAll('.main-nav a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el){
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - 84,
          behavior: 'smooth'
        });
      }
    });
  });

  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const sections = Array.from(document.querySelectorAll('section[id]'));

  if(sections.length && navLinks.length){
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const id = entry.target.id;
          navLinks.forEach(l=>{
            if(l.getAttribute('href') === '#'+id){
              l.classList.add('active');
            } else {
              l.classList.remove('active');
            }
          });
        }
      });
    }, {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0
    });

    sections.forEach(s => observer.observe(s));
  }

  document.querySelectorAll('.scroll-hint').forEach(el=>{
    el.addEventListener('click', (e)=>{
      e.preventDefault();
      const target = document.querySelector(el.getAttribute('href'));
      if(target){
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 84,
          behavior: 'smooth'
        });
        target.focus({ preventScroll: true });
      }
    });
  });

  function initGoalBars(){
    const goalItems = Array.from(document.querySelectorAll('.goal-item'));
    if(goalItems.length === 0) return;

    const values = goalItems.map(it => {
      const v = parseInt(it.getAttribute('data-goals') || '0', 10);
      return isNaN(v) ? 0 : v;
    });

    const max = Math.max(...values, 1);

    goalItems.forEach(it => {
      const v = parseInt(it.getAttribute('data-goals') || '0', 10) || 0;
      const pct = Math.round((v / max) * 100);
      const bar = it.querySelector('.goal-bar');

      if(bar){
        setTimeout(() => {
          bar.style.width = pct + '%';
        }, 120);
      }
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initGoalBars);
  } else {
    initGoalBars();
  }
})();
