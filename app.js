// Array de Objetos JSON (Mínimo 12 Itens) - Tema B 30PRAUM
const eventos = [
    {
        id: 1,
        titulo: "Matuê - Turnê 30Visions Live",
        categoria: "Show",
        preco: 180.00,
        data: "15/10/2026",
        local: "Esplanada/Estacionamento do Estádio Olímpico do Pará (Mangueirão)",
        imagem: "https://images.sk-static.com/images/media/profile_images/artists/9738354/huge_avatar",
        vagas: 150,
        avaliacao: 5.0,
        descricao: "A experiência definitiva de trap com Matuê apresentando seus maiores sucessos e novos lançamentos no palco principal."
    },
    {
        id: 2,
        titulo: "Arena Brasileira",
        categoria: "Show",
        preco: 140.00,
        data: "22/10/2026",
        local: "Parque do Ibirapuera , São Paulo, Brasil",
        imagem: "https://images.sk-static.com/images/media/profile_images/events/43063695/huge_avatar?series_id=3481143",
        vagas: 200,
        avaliacao: 4.9,
        descricao: "Show imersivo com palco 360° trazendo todo o pré-flow e hits icônicos de Teto."
    },
    {
        id: 3,
        titulo: "Mad in Braza",
        categoria: "Show",
        preco: 120.00,
        data: "05/11/2026",
        local: "Vale do Anhangabaú, São Paulo, Brazil",
        imagem: "https://images.sk-static.com/images/media/profile_images/events/43228321/huge_avatar?series_id=3787039",
        vagas: 80,
        avaliacao: 4.8,
        descricao: "Show solo de WIU com produções ao vivo, beats marcantes e participações surpresa."
    },
    {
        id: 4,
        titulo: "30PRAUM COM MATUÊ, TETO E WIU ",
        categoria: "Festival",
        preco: 350.00,
        data: "20/11/2026",
        local: "Marina Park - CE",
        imagem: "https://i1.sndcdn.com/artworks-41q5aXHyqsGfC8l5-UWwZbA-t500x500.jpg",
        vagas: 500,
        avaliacao: 5.0,
        descricao: "O maior festival do selo! Matuê, Teto, WIU e convidados especiais em 12 horas ininterruptas de evento."
    },
    {
        id: 5,
        titulo: "Masterclass: Produção de Beats com WIU",
        categoria: "Oficina",
        preco: 250.00,
        data: "02/12/2026",
        local: "Estúdio 30PRAUM - CE",
        imagem: "https://i.scdn.co/image/ab676161000051741ca68400cf58bd351509d5ac",
        vagas: 25,
        avaliacao: 4.9,
        descricao: "Aprenda as técnicas avançadas de mixagem, masterização e criação de 808s com os produtores do selo."
    },
    {
        id: 6,
        titulo: "VIP Meet & Greet + Soundcheck Matuê",
        categoria: "Meet&Greet",
        preco: 450.00,
        data: "15/10/2026",
        local: "Arena Trap - SP",
        imagem: "https://i.scdn.co/image/ab6761610000e5eb383a90d1849dfb7f0c11d809",
        vagas: 15,
        avaliacao: 5.0,
        descricao: "Acesso exclusivo à passagem de som, foto individual com o artista e kit de mercadorias oficiais 30PRAUM."
    },
    {
        id: 7,
        titulo: "Oficina de Compósitos e Mixagem Trap",
        categoria: "Oficina",
        preco: 190.00,
        data: "10/12/2026",
        local: "Online (Ao Vivo)",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ8pQwC2Su4S1jFRkmdM8Qaro8u4MRed4tzRExMZrqBbAofgaI101A4eRl&s=10",
        vagas: 100,
        avaliacao: 4.7,
        descricao: "WorkShop prático e interativo sobre produção musical moderna para plataformas de streaming."
    },
    {
        id: 8,
        titulo: "30PRAUM Sunset Session",
        categoria: "Festival",
        preco: 220.00,
        data: "18/12/2026",
        local: "Praia do Futuro - CE",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvok6npLDQbILmuW6-AMI_BL3YoVP4d5ql-oe9pTnZ9Iv6s_q0f0iW8ZQ&s=10",
        vagas: 300,
        avaliacao: 4.8,
        descricao: "Festa ao por do sol com DJ Sets exclusivos, lançamentos de faixas inéditas e atmosfera praiana."
    },
    {
        id: 9,
        titulo: "Show Secret Session 30PRAUM",
        categoria: "Show",
        preco: 200.00,
        data: "30/12/2026",
        local: "Local Secreto - SP",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREeoVydq6fyYUeTIzn0xOZmUkW18cPm2T1KhX2sCAaavSQXtpU25Y8Y9Y&s=10",
        vagas: 50,
        avaliacao: 4.9,
        descricao: "Apresentação intimista com local revelado aos compradores apenas 24h antes do evento."
    },
    {
        id: 10,
        titulo: "Workshop de Composição & Rima Trap",
        categoria: "Oficina",
        preco: 90.00,
        data: "08/01/2027",
        local: "Online (Ao Vivo)",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQca5qjFX7bgM5Y0WjldYVlCmtnIHvZIYlPzoSWP8wW8gFy0fTOS2LjjwIN&s=10",
        vagas: 200,
        avaliacao: 4.6,
        descricao: "Desenvolva métricas de rimas, criação de refrões marcantes e presença de palco no mercado da música."
    },
    {
        id: 11,
        titulo: "Backstage Experience - Teto & WIU",
        categoria: "Meet&Greet",
        preco: 400.00,
        data: "22/10/2026",
        local: "Espaço Unimed - SP",
        imagem: "https://i.scdn.co/image/ab67616d0000b273f58730c24a21ae221fa24a96",
        vagas: 20,
        avaliacao: 4.9,
        descricao: "Acesso aos camarins antes da apresentação, foto oficial e merchandising exclusivo."
    },
    {
        id: 12,
        titulo: "30PRAUM Night Club Edition",
        categoria: "Show",
        preco: 110.00,
        data: "16/01/2027",
        local: "Club 30 - RJ",
        imagem: "https://akamai.sscdn.co/letras/360x360/albuns/1/6/c/8/2335191724070470.jpg",
        vagas: 120,
        avaliacao: 4.7,
        descricao: "Noite de clubbing com apresentações de novos talentos e DJs residentes da gravadora."
    }
];

// --- GERENCIAMENTO DE LOCAL STORAGE ---
function obterCarrinho() {
    const carrinho = localStorage.getItem('carrinho_30praum');
    return carrinho ? JSON.parse(carrinho) : [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem('carrinho_30praum', JSON.stringify(carrinho));
    atualizarBadge();
}

function adicionarAoCarrinho(id) {
    let carrinho = obterCarrinho();
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.qtd += 1;
    } else {
        carrinho.push({ id: id, qtd: 1 });
    }

    salvarCarrinho(carrinho);
    alert('Ingresso adicionado com sucesso aos Meus Ingressos!');
}

function atualizarBadge() {
    const badge = document.getElementById('badge-carrinho');
    if (badge) {
        const carrinho = obterCarrinho();
        const totalItens = carrinho.reduce((sum, item) => sum + item.qtd, 0);
        badge.textContent = totalItens;
    }
}

// --- RENDERIZAÇÃO DO CATÁLOGO (INDEX.HTML) ---
let cupomAtivo = null;

document.addEventListener('DOMContentLoaded', () => {
    atualizarBadge();

    const gridEventos = document.getElementById('grid-eventos');
    if (gridEventos) {
        renderizarEventos(eventos);

        // Listeners dos Filtros
        document.getElementById('input-busca').addEventListener('input', aplicarFiltros);
        document.getElementById('select-categoria').addEventListener('change', aplicarFiltros);
        document.getElementById('range-preco').addEventListener('input', (e) => {
            document.getElementById('val-preco').textContent = e.target.value;
            aplicarFiltros();
        });
        document.getElementById('select-ordenacao').addEventListener('change', aplicarFiltros);
        document.getElementById('btn-reset-filtros').addEventListener('click', resetarFiltros);
    }
});

function renderizarEventos(lista) {
    const grid = document.getElementById('grid-eventos');
    const emptyState = document.getElementById('empty-state');
    grid.innerHTML = '';

    if (lista.length === 0) {
        emptyState.classList.remove('d-none');
        return;
    } else {
        emptyState.classList.add('d-none');
    }

    lista.forEach(evento => {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6 col-lg-4 col-xl-3';
        col.innerHTML = `
            <div class="card card-custom card-evento h-100">
                <img src="${evento.imagem}" class="card-img-top" alt="${evento.titulo}" style="height: 180px; object-fit: cover; border-top-left-radius: 12px; border-top-right-radius: 12px;">
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge badge-categoria">${evento.categoria}</span>
                        <small class="text-warning"><i class="fa-solid fa-star"></i> ${evento.avaliacao.toFixed(1)}</small>
                    </div>
                    <h5 class="card-title text-white fw-bold fs-6">${evento.titulo}</h5>
                    <p class="card-text text-gray fs-7 mb-2"><i class="fa-regular fa-calendar me-1"></i> ${evento.data}</p>
                    <p class="card-text text-gray fs-7 mb-3"><i class="fa-solid fa-location-dot me-1"></i> ${evento.local}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center pt-3 border-top border-secondary">
                        <span class="fs-5 fw-bold text-pink">R$ ${evento.preco.toFixed(2)}</span>
                        <div>
                            <a href="detalhes.html?id=${evento.id}" class="btn btn-sm btn-outline-secondary me-1"><i class="fa-solid fa-eye"></i></a>
                            <button onclick="adicionarAoCarrinho(${evento.id})" class="btn btn-sm btn-pink"><i class="fa-solid fa-plus"></i> Ingresso</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });
}

function aplicarFiltros() {
    const busca = document.getElementById('input-busca').value.toLowerCase();
    const categoria = document.getElementById('select-categoria').value;
    const precoMax = parseFloat(document.getElementById('range-preco').value);
    const ordenacao = document.getElementById('select-ordenacao').value;

    let resultado = eventos.filter(item => {
        const atendeBusca = item.titulo.toLowerCase().includes(busca);
        const atendeCategoria = (categoria === 'todas' || item.categoria === categoria);
        const atendePreco = item.preco <= precoMax;
        return atendeBusca && atendeCategoria && atendePreco;
    });

    // Ordenação (Spread operator para não mutar a fonte)
    resultado = [...resultado];
    if (ordenacao === 'menor-preco') {
        resultado.sort((a, b) => a.preco - b.preco);
    } else if (ordenacao === 'maior-preco') {
        resultado.sort((a, b) => b.preco - a.preco);
    } else if (ordenacao === 'nome') {
        resultado.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else if (ordenacao === 'avaliacao') {
        resultado.sort((a, b) => b.avaliacao - a.avaliacao);
    }

    renderizarEventos(resultado);
}

function resetarFiltros() {
    document.getElementById('input-busca').value = '';
    document.getElementById('select-categoria').value = 'todas';
    document.getElementById('range-preco').value = 500;
    document.getElementById('val-preco').textContent = 500;
    document.getElementById('select-ordenacao').value = 'relevancia';
    aplicarFiltros();
}

// --- RENDERIZAÇÃO DA TELA DE DETALHES (DETALHES.HTML) ---
function carregarDetalhesEvento() {
    const container = document.getElementById('detalhes-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const idParam = parseInt(urlParams.get('id'));
    const evento = eventos.find(e => e.id === idParam);

    if (!evento) {
        container.innerHTML = `
            <div class="text-center py-5">
                <h3 class="text-pink">Evento não encontrado!</h3>
                <a href="index.html" class="btn btn-pink mt-3">Voltar ao Catálogo</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="row g-4">
            <div class="col-md-5">
                <img src="${evento.imagem}" class="img-fluid rounded-3 w-100" alt="${evento.titulo}" style="max-height: 350px; object-fit: cover;">
            </div>
            <div class="col-md-7">
                <span class="badge badge-categoria mb-2">${evento.categoria}</span>
                <h2 class="text-white fw-bold mb-3">${evento.titulo}</h2>
                <p class="text-gray mb-3">${evento.descricao}</p>
                <div class="mb-3">
                    <p class="mb-1 text-gray"><i class="fa-regular fa-calendar me-2 text-pink"></i> <strong>Data:</strong> ${evento.data}</p>
                    <p class="mb-1 text-gray"><i class="fa-solid fa-location-dot me-2 text-pink"></i> <strong>Local:</strong> ${evento.local}</p>
                    <p class="mb-1 text-gray"><i class="fa-solid fa-users me-2 text-pink"></i> <strong>Vagas Restantes:</strong> ${evento.vagas}</p>
                    <p class="mb-1 text-gray"><i class="fa-solid fa-star me-2 text-warning"></i> <strong>Avaliação:</strong> ${evento.avaliacao.toFixed(1)} / 5.0</p>
                </div>
                <hr class="border-secondary">
                <div class="d-flex align-items-center justify-content-between mt-4">
                    <span class="display-6 fw-bold text-pink">R$ ${evento.preco.toFixed(2)}</span>
                    <button onclick="adicionarAoCarrinho(${evento.id})" class="btn btn-pink btn-lg px-4"><i class="fa-solid fa-cart-plus me-2"></i> Garantir Ingresso</button>
                </div>
            </div>
        </div>
    `;
}

// --- RENDERIZAÇÃO DA TELA DE CARRINHO (CARRINHO.HTML) ---
function renderizarCarrinho() {
    const tabela = document.getElementById('tabela-carrinho');
    const msgVazio = document.getElementById('carrinho-vazio-msg');
    if (!tabela) return;

    const carrinho = obterCarrinho();
    tabela.innerHTML = '';

    if (carrinho.length === 0) {
        msgVazio.classList.remove('d-none');
        atualizarResumo(0);
        return;
    } else {
        msgVazio.classList.add('d-none');
    }

    let subtotalGeral = 0;

    carrinho.forEach(item => {
        const evento = eventos.find(e => e.id === item.id);
        if (evento) {
            const subtotal = evento.preco * item.qtd;
            subtotalGeral += subtotal;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${evento.imagem}" width="50" height="50" class="rounded me-3" style="object-fit: cover;">
                        <div>
                            <strong class="text-white d-block">${evento.titulo}</strong>
                            <small class="text-gray">${evento.categoria}</small>
                        </div>
                    </div>
                </td>
                <td class="text-gray">R$ ${evento.preco.toFixed(2)}</td>
                <td class="text-center">
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-secondary" onclick="alterarQtd(${evento.id}, -1)">-</button>
                        <span class="btn btn-dark disabled text-white px-3">${item.qtd}</span>
                        <button class="btn btn-outline-secondary" onclick="alterarQtd(${evento.id}, 1)">+</button>
                    </div>
                </td>
                <td class="text-pink fw-bold">R$ ${subtotal.toFixed(2)}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-danger" onclick="removerItem(${evento.id})"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            tabela.appendChild(tr);
        }
    });

    atualizarResumo(subtotalGeral);

    // Listener do Cupom
    document.getElementById('btn-aplicar-cupom').onclick = () => aplicarCupom(subtotalGeral);
}

function alterarQtd(id, delta) {
    let carrinho = obterCarrinho();
    const item = carrinho.find(i => i.id === id);

    if (item) {
        item.qtd += delta;
        if (item.qtd <= 0) {
            carrinho = carrinho.filter(i => i.id !== id);
        }
        salvarCarrinho(carrinho);
        renderizarCarrinho();
    }
}

function removerItem(id) {
    let carrinho = obterCarrinho();
    carrinho = carrinho.filter(i => i.id !== id);
    salvarCarrinho(carrinho);
    renderizarCarrinho();
}

function aplicarCupom(subtotal) {
    const input = document.getElementById('input-cupom').value.trim().toUpperCase();
    const msg = document.getElementById('msg-cupom');

    if (input === '30ESTUDANTE') {
        cupomAtivo = { nome: '30ESTUDANTE', pct: 0.50 };
        msg.className = 'form-text text-success fw-bold';
        msg.textContent = 'Cupom de Estudante (50% OFF) aplicado!';
    } else if (input === '30GANG') {
        if (subtotal >= 300) {
            cupomAtivo = { nome: '30GANG', pct: 0.20 };
            msg.className = 'form-text text-success fw-bold';
            msg.textContent = 'Cupom Grupo 30GANG (20% OFF) aplicado!';
        } else {
            msg.className = 'form-text text-warning fw-bold';
            msg.textContent = 'Cupom 30GANG válido apenas para compras acima de R$ 300,00.';
            cupomAtivo = null;
        }
    } else {
        msg.className = 'form-text text-danger fw-bold';
        msg.textContent = 'Cupom inválido! Tente 30ESTUDANTE ou 30GANG.';
        cupomAtivo = null;
    }

    atualizarResumo(subtotal);
}

function atualizarResumo(subtotal) {
    const elSubtotal = document.getElementById('resumo-subtotal');
    const elDesconto = document.getElementById('resumo-desconto');
    const elTotal = document.getElementById('resumo-total');
    const linhaDesconto = document.getElementById('linha-desconto');
    const nomeCupom = document.getElementById('nome-cupom');

    if (!elSubtotal) return;

    let valorDesconto = 0;

    if (cupomAtivo && subtotal > 0) {
        valorDesconto = subtotal * cupomAtivo.pct;
        linhaDesconto.classList.remove('d-none');
        nomeCupom.textContent = cupomAtivo.nome;
        elDesconto.textContent = valorDesconto.toFixed(2);
    } else {
        linhaDesconto.classList.add('d-none');
    }

    const totalFinal = Math.max(0, subtotal - valorDesconto);
    elSubtotal.textContent = subtotal.toFixed(2);
    elTotal.textContent = totalFinal.toFixed(2);
}