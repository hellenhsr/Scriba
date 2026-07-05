async function carregaLivros() {
    try {
        let html = '';

        livros.forEach(livro => {
            html += `
            <div class="card-produto" data-id="${livro.id}">
                <img src="${livro.imagem}" alt="" />
                <h4>${livro.nome}</h4>
                <div class="estrelas">
                    ${gerarEstrelas(livro.avaliacao)}
                </div>
                <div class="preco">R$ ${livro.preco}</div>
            </div>
        `;
        });

        document.getElementById('produtos-grid').innerHTML = html;

        document.querySelectorAll('.card-produto').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                window.location.href = `amostra.html?id=${id}`;
            });
        });
    } catch (erro) {
        console.error('Erro ao carregar os livros:', erro);
    }
}

function gerarEstrelas(avaliacao) {
    let estrelasHtml = '';
    
    const estrelasTotais = Math.floor(avaliacao);
    const meiaEstrela = (avaliacao % 1) >= 0.5;
    const estrelasVazias = 5 - estrelasTotais - (meiaEstrela ? 1 : 0);

    for (let i = 0; i < estrelasTotais; i++) {
        estrelasHtml += '<i class="fa-solid fa-star"></i>';
    }

    if (meiaEstrela) {
        estrelasHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
    }

    for (let i = 0; i < estrelasVazias; i++) {
        estrelasHtml += '<i class="fa-regular fa-star"></i>'; 
    }

    return estrelasHtml;
}

carregaLivros();