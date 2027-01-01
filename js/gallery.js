(() => {
  const links = [...document.querySelectorAll('#screenshots nav a')];
  const shots = [...document.querySelectorAll('figure')];
  function show() {
    const active = links.find(link => link.hash === location.hash) || links[0];
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const shot of shots) shot.hidden = '#' + shot.id !== active.hash;
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  for (const link of links) link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, '', link.hash);
    show();
  });
  document.querySelector('a[href="#install"]').addEventListener('click', () => {
    document.getElementById('install').open = true;
  });
  window.addEventListener('hashchange', show);
  show();
})();
