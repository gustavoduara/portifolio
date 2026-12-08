const icone = (id) => `https://skillicons.dev/icons?i=${id}&theme=dark`;

const projetos = [
    {
        titulo: 'SerraDrive (Locadora de Veículos)',
        etiqueta: '✓ Concluído',
        imagem: './assets/serradrive.jpg',
        destaque: true,
        urlRepositorio: 'https://github.com/gustavoduara/SerraDrive',
        urlOnline: 'https://serradrive-bqgdgcctg7hjh8cy.brazilsouth-01.azurewebsites.net',
        aviso: 'Demonstração publicada no Azure. O primeiro acesso pode demorar um pouco.',
        stack: ['C#', '.NET 10', 'Angular 20', 'TypeScript', 'SQL Server', 'Docker'],
        descricao: 'Sistema web multiempresa para gestão de locadoras. A locadora controla frota, planos de cobrança, clientes, cupons, reservas e aluguéis com devolução; o cliente busca carros de todas as locadoras, reserva online e conversa com a locadora em tempo real (SignalR). Autenticação JWT, perfis de acesso, confirmação de e-mail, LGPD, testes automatizados (~89% de cobertura), CI no GitHub Actions e Docker.'
    },
    {
        titulo: 'Achei Minha Foto',
        etiqueta: '● Em desenvolvimento',
        imagem: './assets/acheiminhafoto.svg',
        urlRepositorio: 'https://github.com/gustavoduara/achei-minha-foto',
        stack: ['.NET 10', 'Clean Architecture', 'PostgreSQL', 'Docker', 'xUnit', 'GitHub Actions'],
        descricao: 'Plataforma em que fotógrafos publicam as fotos de um evento e os convidados encontram as suas enviando uma selfie. Já funcionam as contas, os eventos e o envio de fotos com marca d\'água, com testes unitários e de integração. A busca por rosto (Python) e a interface (Angular) são as próximas fases.'
    },
    {
        titulo: 'Empilha (Hamburgueria Lab)',
        etiqueta: '✓ Concluído',
        imagem: './assets/empilha.jpg',
        urlRepositorio: 'https://github.com/gustavoduara/hamburgueria-lab',
        stack: ['React', 'TypeScript', 'Three.js', 'Remotion', 'Vite'],
        descricao: 'Site de uma hamburgueria fictícia em que a pessoa monta o próprio hambúrguer e vê cada camada cair em 3D, da chapa até o embrulho. Tem modo leve para celulares. O pedido é apenas uma simulação.'
    },
    {
        titulo: 'Poke Lab',
        etiqueta: '● Em produção',
        imagem: './assets/pokelab.jpg',
        urlRepositorio: 'https://github.com/gustavoduara/poke-lab',
        stack: ['React', 'TypeScript', 'Three.js', 'Vite'],
        descricao: 'Interface 3D para comércio: site de restaurante de poke com montador de bowl em 3D, em que a pessoa escolhe cada ingrediente e vê o pedido sendo montado. Tem cardápio, sushi, carrinho e modo leve para celulares. O restaurante e os pedidos são de demonstração.'
    },
    {
        titulo: 'VitrinePro',
        etiqueta: '● Em produção',
        imagem: './assets/vitrinepro.jpg',
        urlRepositorio: 'https://github.com/gustavoduara/VitrinePro',
        stack: ['HTML', 'CSS', 'JavaScript'],
        descricao: 'Interface 3D para comércio: vitrine interativa para lojas, apresentada aqui com uma loja de streetwear. Os looks aparecem em formato de passarela, com marcadores em cada peça para explorar nome e preço.'
    },
    {
        titulo: 'DuoBingo',
        imagem: './assets/duoBingo.png',
        urlRepositorio: 'https://github.com/gustavoduara/DuobingoFork',
        stack: ['HTML', 'CSS', 'JavaScript'],
        descricao: 'Projeto em grupo na Academia do Programador: sistema completo para automação de testes educacionais. Cadastra disciplinas e matérias, estrutura um banco de questões e gera provas customizadas com facilidade.'
    },
    {
        titulo: 'Controle de Cinema (APMDb)',
        imagem: './assets/ControleCinema.png',
        urlRepositorio: 'https://github.com/gustavoduara/GerenciamentoDeFilme',
        stack: ['HTML', 'CSS', 'C#', '.NET'],
        descricao: 'Aplicação web de catálogo de filmes e séries inspirada no TMDB. Busca títulos, explora lançamentos populares, navega por categorias e mostra avaliações de público em tempo real.'
    }
];

const habilidades = [
    { grupo: 'Back-end', itens: [['cs', 'C#'], ['dotnet', '.NET'], ['java', 'Java'], ['nodejs', 'Node.js']] },
    { grupo: 'Front-end', itens: [['angular', 'Angular'], ['ts', 'TypeScript'], ['html', 'HTML'], ['css', 'CSS'], ['bootstrap', 'Bootstrap'], ['tailwind', 'Tailwind']] },
    { grupo: 'Bancos de dados', itens: [['mysql', 'MySQL'], ['postgres', 'Postgres'], ['sqlite', 'SQLite'], ['mongodb', 'MongoDB']] },
    { grupo: 'Ferramentas', itens: [['docker', 'Docker'], ['git', 'Git'], ['github', 'GitHub'], ['githubactions', 'Actions'], ['azure', 'Azure']] }
];

function renderizarProjetos() {
    const grade = document.getElementById('projectGrid');
    grade.innerHTML = projetos.map(p => `
        <article class="project reveal ${p.destaque ? 'featured' : ''}">
            <a class="p-img" href="${p.urlOnline || p.urlRepositorio}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
                <img src="${p.imagem}" alt="Imagem do projeto ${p.titulo}" loading="lazy">
                ${p.etiqueta ? `<span class="tag-destaque">${p.etiqueta}</span>` : ''}
            </a>
            <div class="p-body">
                <div class="chips">${p.stack.map(s => `<span class="chip">${s}</span>`).join('')}</div>
                <h3>${p.titulo}</h3>
                <p>${p.descricao}</p>
                ${p.aviso ? `<small class="muted">${p.aviso}</small>` : ''}
                <div class="p-actions">
                    ${p.urlOnline ? `<a class="btn btn-primary" href="${p.urlOnline}" target="_blank" rel="noopener">Ver online</a>` : ''}
                    <a class="p-link" href="${p.urlRepositorio}" target="_blank" rel="noopener" aria-label="Ver repositório de ${p.titulo}">Ver repositório <span>→</span></a>
                </div>
            </div>
        </article>`).join('');
}

function renderizarHabilidades() {
    const grade = document.getElementById('skillGrid');
    grade.innerHTML = habilidades.map(g => `
        <div class="skill-group reveal">
            <h3>${g.grupo}</h3>
            <div class="skill-list">
                ${g.itens.map(([id, nome]) => `
                    <div class="skill">
                        <img src="${icone(id)}" alt="${nome}" loading="lazy">
                        <span>${nome}</span>
                    </div>`).join('')}
            </div>
        </div>`).join('');
}

function configurarMenu() {
    const botao = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    botao.addEventListener('click', () => {
        const aberto = links.classList.toggle('open');
        botao.setAttribute('aria-expanded', aberto);
    });

    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        links.classList.remove('open');
        botao.setAttribute('aria-expanded', 'false');
    }));

    const secoes = [...document.querySelectorAll('main section[id]')];
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (!e.isIntersecting) return;
            links.querySelectorAll('a').forEach(a =>
                a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(s => observador.observe(s));
}

function configurarAnimacoes() {
    const itens = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        itens.forEach(i => i.classList.add('visible'));
        return;
    }
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observador.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    itens.forEach(i => observador.observe(i));
}

function main() {
    renderizarProjetos();
    renderizarHabilidades();
    configurarMenu();
    configurarAnimacoes();
    document.getElementById('ano').textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', main);
