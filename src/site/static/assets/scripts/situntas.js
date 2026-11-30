(() => {
  const actions = document.getElementById('situntas-module-actions');
  if (!actions) return;

  const modules = Array.from(document.querySelectorAll('.module-detail'));
  function setModulesOpen(open) {
    modules.forEach(module => { module.open = open; });
  }

  function openLinkedModule() {
    const module = document.getElementById(location.hash.slice(1));
    if (module?.classList.contains('module-detail')) module.open = true;
  }

  document.getElementById('situntas-open-modules').addEventListener('click', () => setModulesOpen(true));
  document.getElementById('situntas-close-modules').addEventListener('click', () => setModulesOpen(false));
  window.addEventListener('hashchange', openLinkedModule);
  openLinkedModule();
  actions.hidden = false;
})();
