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

async function carregarDetalhesDoLivro() {
    const parametrosUrl = new URLSearchParams(window.location.search);
    const idDoLivro = parametrosUrl.get('id');

    if (!idDoLivro) {
        alert("Nenhum livro selecionado!");
        window.location.href = 'index.html';
        return;
    }

    try {
        let html = '';
        const livroEncontrado = livros.find(livro => livro.id === idDoLivro);

        if (livroEncontrado) {

            html = `
                <div class="capa">
                    <img src="${livroEncontrado.imagem}" alt="" />
                </div>
                <button class="amostra">LER AMOSTRA</button>
            `;

            document.getElementById('mangoo').innerHTML = html;

            html = `
              <h2 class="titulo">${livroEncontrado.nome}</h2>
                <div class="produto">
                    <span class="preco">R$ ${livroEncontrado.preco}</span>
                    <div class="estrelas">
                        ${gerarEstrelas(livroEncontrado.avaliacao)}
                    </div>
                </div>
                <div class="descricao">
                    <h3>SOBRE O PRODUTO:</h3>
                    <p>
                        ${livroEncontrado.sinopse}
                    </p>
                </div>
                <ul class="infos-tecnicas">
                    <li><i class="fa-solid fa-earth-americas"></i> ANO DE PUBLICAÇÃO - ${livroEncontrado.ano_publicacao}</li>
                    <li><i class="fa-solid fa-building"></i> EDITORA - ${livroEncontrado.editora}</li>
                    <li><i class="fa-solid fa-file-lines"></i> GÊNERO - ${livroEncontrado.genero}</li>
                    <li><i class="fa-regular fa-user"></i> AUTOR - ${livroEncontrado.autor}</li>
                </ul>
                <a href="Livros.html"><button class="voltar">Voltar</button></a>
                </div>
            `;

            document.getElementById('detalhesLivro').innerHTML = html;

        } else {
            document.getElementById('detalhesLivro').innerHTML = '<h2>Livro não encontrado.</h2>';
        }

    } catch (erro) {
        console.error('Erro ao carregar os detalhes:', erro);
    }
}

carregarDetalhesDoLivro();