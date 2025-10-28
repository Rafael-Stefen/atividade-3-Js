export const Templates = {
  home() {
    return `
      <section class="hero">
        <h1>Bem-vindo à ONG Esperança</h1>
        <p>Junte-se à ONG Esperança e ajude a levar dignidade, educação e alimento a quem mais precisa.</p>
      </section>
    `;
  },

  projetos(list = []) {
    const items = list.map(p => `
      <li class="card">
        <h3>${p.titulo}</h3>
        <p>${p.descricao}</p>
        <small>Status: ${p.status}</small>
      </li>
    `).join('');

    return `
      <section>
        <h1>Nossos Projetos</h1>
        <input id="filtro" type="search" placeholder="Filtrar por título..." />
        <ul id="lista-projetos" class="cards">${items}</ul>
      </section>
    `;
  }
};
