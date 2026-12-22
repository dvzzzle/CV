(() => {
  const projectAnchors = new Set(['projects', 'services', 'cases', 'project-contact']);
  const modeLinks = Array.from(document.querySelectorAll('[data-mode]'));
  const panels = Array.from(document.querySelectorAll('[data-content]'));
  let active;
  function showMode(isNavigation = false) {
    const target = location.hash.slice(1);
    const mode = projectAnchors.has(target) ? 'projects' : target === 'top' || target === 'main' ? (active || 'hire') : 'hire';
    const changed = active !== mode;
    active = mode;
    for (const panel of panels) panel.hidden = panel.dataset.content !== mode;
    for (const link of modeLinks) {
      if (link.dataset.mode === mode) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (changed && target) {
      requestAnimationFrame(() => {
        if (target === 'projects' || target === 'hire') window.scrollTo({top:0,behavior:'instant'});
        else document.getElementById(target)?.scrollIntoView({behavior: isNavigation ? 'instant' : 'auto'});
      });
    }
  }
  window.addEventListener('hashchange', () => showMode(true));
  showMode();
})();