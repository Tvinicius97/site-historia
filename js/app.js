// Faz uma consulta à tabela "assuntos" e devolve uma lista
async function buscar(consulta) {
  const resposta = await fetch(`${SUPABASE_URL}/rest/v1/assuntos?${consulta}`, {
    headers: { apikey: SUPABASE_KEY }
  });
  if (!resposta.ok) throw new Error(`Erro ${resposta.status}: ${await resposta.text()}`);
  return resposta.json();
}

// Página inicial: monta o índice agrupado por período
async function montarIndice(area) {
  const assuntos = await buscar('select=slug,titulo,periodo&order=id');
  area.textContent = assuntos.length ? '' : 'Nenhum assunto publicado ainda.';
  const listas = {};

  for (const assunto of assuntos) {
    if (!listas[assunto.periodo]) {
      const titulo = document.createElement('h2');
      titulo.textContent = assunto.periodo;
      listas[assunto.periodo] = document.createElement('ul');
      area.append(titulo, listas[assunto.periodo]);
    }
    const link = document.createElement('a');
    link.href = `assunto.html?s=${encodeURIComponent(assunto.slug)}`;
    link.textContent = assunto.titulo;
    const item = document.createElement('li');
    item.append(link);
    listas[assunto.periodo].append(item);
  }
}

// Página do assunto: lê o "?s=..." do endereço e mostra o texto
async function montarAssunto(area) {
  const slug = new URLSearchParams(location.search).get('s') || '';
  const [assunto] = await buscar(`select=titulo,conteudo&slug=eq.${encodeURIComponent(slug)}`);
  if (!assunto) {
    area.textContent = 'Assunto não encontrado. Volte ao início e escolha outro.';
    return;
  }
  document.title = `${assunto.titulo} | Aprenda História`;
  // innerHTML interpreta as tags: só você deve poder escrever nessa coluna
  area.innerHTML = assunto.conteudo || '<p>Texto em preparação.</p>';
  const titulo = document.createElement('h1');
  titulo.textContent = assunto.titulo;
  area.prepend(titulo);
}

const indice = document.querySelector('#indice');
const artigo = document.querySelector('#artigo');
const area = indice || artigo;

(indice ? montarIndice(indice) : montarAssunto(artigo)).catch((erro) => {
  console.error(erro);
  area.textContent = 'Não foi possível carregar. Confira o arquivo js/config.js e sua conexão.';
});
