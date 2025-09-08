fetch('produtos.json')
  .then(response => response.json())
  .then(produtos => {
    const container = document.getElementById('produtos-container');

    produtos.forEach(produto => {
      const card = document.createElement('div');
      card.classList.add('produto');

      card.innerHTML = `
        <h2>${produto.nome}</h2>
        <p class="descricao">${produto.descricao}</p>
        <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
        <button>Comprar</button>
      `;

      const btn = card.querySelector('button');
      btn.addEventListener('click', () => {
        alert(`Você comprou: ${produto.nome}`);
        console.log(`Produto comprado: ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
      });

      container.appendChild(card);
    });
  })
  .catch(err => console.error('Erro ao carregar produtos:', err));
