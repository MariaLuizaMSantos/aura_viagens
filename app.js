// 1. Estrutura de dados dos destinos (JSON)
const destinos = [
  {
    "id": 1,
    "titulo": "Maldivas Encantadoras",
    "descricao": "Bangalôs sobre as águas e um mar azul-turquesa inesquecível.",
    "conteudo": "As Ilhas Maldivas são o destino perfeito para quem busca luxo, tranquilidade e contato com a vida marinha. Este pacote inclui 5 noites em resort all-inclusive, passeios de snorkel guiados e jantares exclusivos à beira-mar.",
    "categoria": "Praia",
    "preco": "R$ 12.500",
    "duracao": "6 dias / 5 noites",
    "imagem": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600"
  },
  {
    "id": 2,
    "titulo": "Outono em Kyoto",
    "descricao": "Explore templos históricos e a beleza das folhas de outono no Japão.",
    "conteudo": "Kyoto reflete a essência do Japão tradicional. Visite o Templo do Pavilhão Dourado, caminhe pelo bosque de bambu de Arashiyama e experimente a culinária kaiseki tradicional nesta viagem mágica durante o outono oriental.",
    "categoria": "Cultural",
    "preco": "R$ 15.800",
    "duracao": "8 dias / 7 noites",
    "imagem": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"
  },
  {
    "id": 3,
    "titulo": "Aventura na Islândia",
    "descricao": "Cachoeiras majestosas, praias de areia preta e a Aurora Boreal.",
    "conteudo": "Uma expedição pelas paisagens mais surreais da Terra. O roteiro inclui a rota do Golden Circle, banhos termais na Blue Lagoon e caçadas noturnas guiadas para presenciar o espetáculo da Aurora Boreal.",
    "categoria": "Aventura",
    "preco": "R$ 18.200",
    "duracao": "7 dias / 6 noites",
    "imagem": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600"
  }
];

// Executa as funções corretas ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("container-cards")) {
    renderizarHome();
  }
  if (document.getElementById("container-detalhes")) {
    renderizarDetalhes();
  }
});

// 2. FUNÇÃO DA HOME-PAGE: Renderiza os cards dinamicamente
function renderizarHome() {
  const container = document.getElementById("container-cards");
  container.innerHTML = ""; // Limpa o container

  destinos.forEach(destino => {
    // Cria o elemento do card
    const card = document.createElement("div");
    card.classList.add("card-destino");

    card.innerHTML = `
      <div class="card-image">
        <img src="${destino.imagem}" alt="${destino.titulo}">
        <span class="tag-categoria">${destino.categoria}</span>
      </div>
      <div class="card-content">
        <h3>${destino.titulo}</h3>
        <p>${destino.descricao}</p>
        <div class="card-footer">
          <span class="preco">${destino.preco}</span>
          <a href="detalhes.html?id=${destino.id}" class="btn-detalhes">Ver Detalhes</a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// 3. FUNÇÃO DA PÁGINA DE DETALHES: Captura o ID pela URL e preenche a página
function renderizarDetalhes() {
  // Captura os parâmetros da URL (Query String)
  const params = new URLSearchParams(window.location.search);
  const idDestino = parseInt(params.get("id"));

  // Busca o destino correspondente na lista JSON
  const destino = destinos.find(d => d.id === idDestino);

  const container = document.getElementById("container-detalhes");

  // Se o destino não for encontrado, exibe mensagem de erro
  if (!destino) {
    container.innerHTML = `
      <div class="erro-not-found">
        <h2>Destino não encontrado! 🧭</h2>
        <p>O roteiro solicitado não existe ou foi removido.</p>
        <a href="index.html" class="btn-voltar">Voltar para a Home</a>
      </div>
    `;
    return;
  }

  // Preenche dinamicamente a página de detalhes
  container.innerHTML = `
    <div class="detalhes-grid">
      <div class="detalhes-imagem">
        <img src="${destino.imagem}" alt="${destino.titulo}">
      </div>
      <div class="detalhes-info">
        <span class="tag-categoria">${destino.categoria}</span>
        <h1>${destino.titulo}</h1>
        <p class="duracao">⏱️ <strong>Duração:</strong> ${destino.duracao}</p>
        <p class="preco-detalhe">Valor por pessoa: <strong>${destino.preco}</strong></p>
        
        <hr>
        
        <div class="descricao-completa">
          <h3>Sobre o Roteiro</h3>
          <p>${destino.conteudo}</p>
        </div>

        <div class="acoes">
          <a href="index.html" class="btn-voltar">← Voltar para os Destinos</a>
          <button class="btn-comprar" onclick="alert('Reserva solicitada com sucesso!')">Reservar Viagem</button>
        </div>
      </div>
    </div>
  `;
}