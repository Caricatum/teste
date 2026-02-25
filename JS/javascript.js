const Conteudo = document.getElementById("Conteudo");
const inicialDiv = document.getElementById("Inicial");
const pratosDiv = document.getElementById("Pratos");
const bebidaDiv = document.getElementById("Bebida");
const contatoDiv = document.getElementById("Contato");


function abrirModal(nome, descricao, preco, imagem) {
    document.getElementById("staticBackdropLabel").innerText = nome;
    document.getElementById("descricaoModal").innerText = descricao;
    document.getElementById("modalPreco").innerText = "R$ " + preco;
    document.getElementById("modalImagem").src = imagem;
}


//Inicialização
document.addEventListener("DOMContentLoaded", function () {
    console.log("iniciou");

    fetch("Pages/inicial.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao carregar inicial.html");
            }
            return response.text();
        })
        .then(html => {
            Conteudo.innerHTML = html;
        })
        .catch(error => {
            Conteudo.innerHTML = "<h1>Não foi possível carregar a página inicial</h1>";
            console.error(error);
        });
});

//Inicial
inicialDiv.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("Inicial");

    fetch("Pages/inicial.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao carregar inicial.html");
            }
            return response.text();
        })
        .then(html => {
            Conteudo.innerHTML = html;
        })
        .catch(error => {
            Conteudo.innerHTML = "<h1>Não foi possível carregar a página inicial</h1>";
        });

});


//Pratos
pratosDiv.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("Pratos");

    fetch("Pages/pratos.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao carregar pratos.html");
            }
            return response.text();
        })
        .then(html => {
            Conteudo.innerHTML = html;

            fetch('Data/pratos.json')
                .then(res => res.json())
                .then(pratos => {
                    const lista = document.getElementById("ListaPratos");
                    let card = '';
                    pratos.forEach(prato => {
                        card += `
                        <div class="p-2 col-12 col-md-4" >
                            <div class="card mb-3 text-white" style="background-color:#6b0103;">
                                <div class="d-flex align-items-center">
                                    <div class="img-area me-2 ms-2">
                                        <img src="${prato.imagem}" class="card-img-fixed pratoimg" alt="Imagem do prato">
                                    </div>

                                    <div class="flex-grow-1">
                                        <h5 class="card-title truncate-1-line">${prato.nome}</h5>
                                        <p class="card-text truncate-2-lines">
                                            ${prato.descricao}
                                        </p>
                                        <div class="d-flex justify-content-between align-items-center flex-wrap">
                                            <strong>R$ ${prato.preco.toFixed(2).replace('.', ',')}</strong>
                                            <button type="button" class="btn btn-primary btn-sm me-2 mb-2" data-bs-toggle="modal"
                                                data-bs-target="#staticBackdrop" onclick="abrirModal('${prato.nome}', '${prato.descricao}', '${prato.preco}', '${prato.imagem}')">
                                                Informação
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        `
                    });
                    lista.innerHTML = card;

                })
                .catch(err => console.error("Erro ao carregar JSON:", err));
        })
        .catch(error => {
            Conteudo.innerHTML = "<h1>Não foi possível carregar a página de pratos</h1>";
        });

});

//Bebida
bebidaDiv.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("Bebidas");

    fetch("Pages/bebidas.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao carregar bebidas.html");
            }
            return response.text();
        })
        .then(html => {
            Conteudo.innerHTML = html;

            fetch('Data/bebidas.json')
                .then(res => res.json())
                .then(bebidas => {
                    const lista = document.getElementById("ListaBebidas");
                    let card = '';
                    bebidas.forEach(bebida => {
                        card += `
                        <div class="p-2 col-12 col-md-4" >
                            <div class="card mb-3 text-white" style="background-color:#6b0103;">
                                <div class="d-flex align-items-center">
                                    <div class="img-area me-2 ms-2">
                                        <img src="${bebida.imagem}" class="card-img-fixed pratoimg" alt="Imagem do prato">
                                    </div>

                                    <div class="flex-grow-1">
                                        <h5 class="card-title truncate-1-line">${bebida.nome}</h5>
                                        <p class="card-text truncate-2-lines">
                                            ${bebida.descricao}
                                        </p>
                                        <div class="d-flex justify-content-between align-items-center flex-wrap">
                                            <strong>R$ ${bebida.preco.toFixed(2).replace('.', ',')}</strong>
                                            <button type="button" class="btn btn-primary btn-sm me-2 mb-2" data-bs-toggle="modal"
                                                data-bs-target="#staticBackdrop" onclick="abrirModal('${bebida.nome}', '${bebida.descricao}', '${bebida.preco}', '${bebida.imagem}')">
                                                Informação
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        `
                    });
                    lista.innerHTML = card;

                })
                .catch(err => console.error("Erro ao carregar JSON:", err));
            
        })
        .catch(error => {
            Conteudo.innerHTML = "<h1>Não foi possível carregar a página de bebidas</h1>";
        });

});

//Contato
contatoDiv.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("Contato");

    fetch("Pages/contato.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao carregar contato.html");
            }
            return response.text();
        })
        .then(html => {
            Conteudo.innerHTML = html;
            if (typeof initContato === 'function') {
                initContato();
            }
        })
        .catch(error => {
            Conteudo.innerHTML = "<h1>Não foi possível carregar a página de contatos</h1>";
        });

});


// Inicializa os handlers do formulário de contato (chame após inserir o HTML no DOM)
function initContato() {
    const meuForm = document.getElementById('formContato');
    if (!meuForm) return;
    // evita múltiplas inicializações
    if (meuForm.dataset.inited === 'true') return;
    // Desativa a validação HTML5 para que o handler 'submit' seja sempre chamado
    meuForm.noValidate = true;
    console.log('initContato: formulário inicializado');

    meuForm.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("nome");
        const senha = document.getElementById("senha");
        const tel = document.getElementById("telefone");
        const data = document.getElementById("data");
        const cpf = document.getElementById("cpf");
        const assunto = document.getElementById("assunto");
        const msg = document.getElementById("msg");
        const genero = document.querySelector('input[name="genero"]:checked');
        

        let erros = [];

        if (!nome || nome.value == "") {
            erros.push('Escreva seu nome.');
        }
        if (!senha || senha.value == "" || senha.value.length < 6 || !/[A-Z]/.test(senha.value) || !/[a-z]/.test(senha.value)) {
            erros.push('Digite uma senha com pelo menos 6 caracteres, uma letra maiuscula e minuscula.');
        }
        if (!tel || tel.value == "" || tel.value.replace(/\D/g, '').length < 11) {
            erros.push('Colque um telefone valido com pelo menos 11 numeros (contando com o DD).');
        }
        if (!data || data.value == "" ) {
            erros.push('Coloque uma data de nascimento valida.');
        }
        if (!cpf || cpf.value == "" || cpf.value.replace(/\D/g, '').length != 11) {
            erros.push('Coloque um CPF valido com 11 numeros.');
        }
        if (!assunto || assunto.value == ""){
            erros.push('Selecione um assunto.');
        }
        if (!msg || msg.value == ""){
            erros.push('Digite uma mesnagem.');
        }
        if (!genero || genero.value == ""){
            erros.push('Selecione um gênero.');
        }
        

        const mensagensEl = document.getElementById('mensagem'); // container para alerts
        if (mensagensEl) mensagensEl.innerHTML = ''; // limpa mensagens anteriores

        if (erros.length > 0) {
            if (mensagensEl) {
                mensagensEl.innerHTML = `
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <ul class="mb-0">${erros.map(e => `<li>${e}</li>`).join('')}</ul>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>`;
                // rolar suavemente até a área de mensagens para torná-la visível
                mensagensEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                // fallback: rolar para o topo da página
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } else {
            if (mensagensEl) {
                mensagensEl.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                Formulário enviado com sucesso!
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>`;
                // rolar até a mensagem de sucesso
                mensagensEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            meuForm.reset();
        }

    });

    meuForm.dataset.inited = 'true';
}
