// Botão "Saiba Mais"
const botaoSaibaMais = document.getElementById('botaoSaibaMais');
botaoSaibaMais.addEventListener('click', () => {
    window.scrollTo({
        top: document.getElementById('sobre').offsetTop - 20,
        behavior: 'smooth'
    });
});

// Formulário de Contato
const formContato = document.getElementById('formContato');
const mensagemSucesso = document.getElementById('mensagemSucesso');

formContato.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';
    mensagemSucesso.style.display = 'block';
    setTimeout(() => mensagemSucesso.style.display = 'none', 4000);
});

// Animação ao rolar a página
const secoesAnimar = document.querySelectorAll('.animar-entrada');
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('animado');
    });
}, { threshold: 0.1 });

secoesAnimar.forEach(secao => observador.observe(secao));

// 📊 Gráfico de Preços de Cereais - Tempo Real
const ctx = document.getElementById('graficoCereais').getContext('2d');

// Dados base
let dadosPrecos = {
    labels: ['Soja', 'Milho', 'Trigo', 'Arroz', 'Café'],
    datasets: [{
        label: 'Preço (R$/saca) - Atualizado',
        data: [145.20, 89.50, 112.30, 78.40, 320.10],
        backgroundColor: [
            'rgba(76, 175, 80, 0.6)',
            'rgba(255, 193, 7, 0.6)',
            'rgba(33, 150, 243, 0.6)',
            'rgba(156, 39, 176, 0.6)',
            'rgba(244, 67, 54, 0.6)'
        ],
        borderWidth: 1,
        borderRadius: 8
    }]
};

// Cria o gráfico
let graficoCereais = new Chart(ctx, {
    type: 'bar',
    data: dadosPrecos,
    options: {
        responsive: true,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: { display: true, text: 'Valor em Reais (R$)' }
            }
        }
    }
});

// Atualização em tempo real (simula variação de mercado)
setInterval(() => {
    dadosPrecos.datasets[0].data = dadosPrecos.datasets[0].data.map(valor => {
        let variacao = (Math.random() - 0.5) * 5; // Variação de -2,5 a +2,5
        return Math.max(valor + variacao, 20).toFixed(2); // Mínimo de R$20,00
    });
    graficoCereais.update();
}, 2000); // Atualiza a cada 2 segundos

// 📉 Índice de Perda de Produtividade - Atualização Dinâmica
const valorIndice = document.getElementById('valorIndice');
const barraNivel = document.querySelector('.nivel-perda');

function atualizarIndice() {
    let perdaAtual = (12 + Math.random() * 12).toFixed(1); // Varia entre 12% e 24%
    valorIndice.textContent = `${perdaAtual}%`;
    barraNivel.style.width = `${perdaAtual}%`;

    // Muda cor conforme nível
    if (perdaAtual < 10) valorIndice.style.color = '#4caf50';
    else if (perdaAtual < 20) valorIndice.style.color = '#f57c00';
    else valorIndice.style.color = '#f44336';
}

atualizarIndice();
setInterval(atualizarIndice, 3000); // Atualiza a cada 3 segundos
