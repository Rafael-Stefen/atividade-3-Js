export const routes = {
  '/home': 'home',
  '/projetos': 'projetos',
  '/cadastro': 'cadastro'
};

export function getRoute() {
  const hash = location.hash.replace('#', '');
  const path = hash || '/home';
  return routes[path] ? path : '/home';
}

export function onRouteChange(cb) {
  window.addEventListener('hashchange', () => cb(getRoute()));
  window.addEventListener('load', () => cb(getRoute()));
}
