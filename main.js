import { onRouteChange, getRoute } from './router.js';
import { Templates } from './templates.js';

const app = document.querySelector('main') || document.querySelector('#app');

// Lista fixa de projetos
const projetos = [
  { id: 1, titulo: 'Cozinha Solidária', descricao: 'Produção e entrega de refeições balanceadas.', status: 'Em andamento' },
  { id: 2, titulo: 'Trilha do Futuro', descricao: 'Aulas de reforço escolar e letramento digital.', status: 'Em andamento' },
  { id: 3, titulo: 'Mutirão da Limpeza', descricao: 'Ação comunitária mensal nos bairros.', status: 'Concluído' }
];

function render(path) {
  switch (path) {
    case '/home':
      app.innerHTML = Templates.home();
      break;
    case '/projetos':
      app.innerHTML = Templates.projetos(projetos);
      addFiltro();
      break;
    default:
      location.hash = '#/home';
  }
}

function addFiltro() {
  const input = app.querySelector('#filtro');
  const lista = app.querySelector('#lista-projetos');

  input.addEventListener('input', () => {
    const termo = input.value.toLowerCase();
    const filtrados = projetos.filter(p => p.titulo.toLowerCase().includes(termo));
    lista.innerHTML = filtrados.map(p => `
      <li class="card">
        <h3>${p.titulo}</h3>
        <p>${p.descricao}</p>
        <small>Status: ${p.status}</small>
      </li>
    `).join('');
  });
}

onRouteChange(render);
render(getRoute());
