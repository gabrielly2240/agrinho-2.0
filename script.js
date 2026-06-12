// Variável global para armazenar última pegada calculada
let pegadaAtualCO2 = 0;

// Função principal de cálculo de carbono
const calcularImpacto = () => {
    const combustivel = document.getElementById('combustivelCalc').value;
    const consumo = parseFloat(document.getElementById('consumoL').value);
    const horas = parseFloat(document.getElementById('horasTrab').value);
    
    if (isNaN(consumo) || isNaN(horas) || consumo <= 0 || horas <= 0) {
        alert("Por favor, insira valores válidos de consumo e horas.");
        return;
    }
    
    let fator = combustivel === 'diesel' ? 2.68 : 1.95;
    let emissaoTotal = consumo * horas * fator; // kg CO2
    pegadaAtualCO2 = emissaoTotal;
    
    // Árvores necessárias (cada árvore sequestra ~6kg CO2/ano)
    let arvores = Math.ceil(emissaoTotal / 6);
    
    // Determinar nota ecológica
    let nota = "", msg = "";
    let percentProgress = 0;
    
    if (emissaoTotal <= 500) {
        nota = "A+ 🌟"; 
        msg = "Propriedade referência em baixo carbono!";
        percentProgress = 100;
    } else if (emissaoTotal <= 1200) {
        nota = "B 🌿"; 
        msg = "Bom desempenho, mas pode melhorar com pequenas ações.";
        percentProgress = 70;
    } else if (emissaoTotal <= 2500) {
        nota = "C ⚠️"; 
        msg = "Impacto médio: implemente manutenção e biodiesel.";
        percentProgress = 45;
    } else if (emissaoTotal <= 5000) {
        nota = "D 🌫️"; 
        msg = "Atenção! Suas emissões estão altas. Missões prioritárias.";
        percentProgress = 25;
    } else {
        nota = "E 🚨"; 
        msg = "Crítico: revise urgentemente combustíveis e horas ociosas.";
        percentProgress = 10;
    }
    
    // Atualizar DOM
    document.getElementById('notaEco').innerHTML = nota;
    document.getElementById('statusMsg').innerHTML = msg;
    document.getElementById('emissaoTotal').innerHTML = emissaoTotal.toFixed(1) + " kg CO₂";
    document.getElementById('arvoresNeed').innerHTML = arvores;
    
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = percentProgress + "%";
    progressFill.style.backgroundColor = percentProgress > 60 ? '#2e7d32' : (percentProgress > 30 ? '#f9a825' : '#d32f2f');
    
    // Gerar dicas personalizadas
    const dicasContainer = document.getElementById('dicasCarbon');
    let dicasArray = [];
    
    if (combustivel === 'diesel') {
        dicasArray.push("🔁 Troque para biodiesel B20/B100 e reduza até 25% da pegada.");
    }
    if (consumo > 10) {
        dicasArray.push("⚙️ Regule injectores e faça revisão periódica: redução média de 12% no consumo.");
    }
    if (horas > 150) {
        dicasArray.push("📅 Planeje rotas e evite horas ociosas — desligue motor em pausas longas.");
    }
    if (arvores > 20) {
        dicasArray.push(`🌳 Plante ${Math.min(arvores, 80)} mudas nativas em áreas de reserva para compensar emissões.`);
    }
    if (dicasArray.length === 0) {
        dicasArray.push("✨ Você já está no caminho verde! Continue monitorando e compartilhe boas práticas.");
    }
    
    dicasContainer.innerHTML = dicasArray.map(d => `<li><i class="fas fa-leaf"></i> ${d}</li>`).join('');
    document.getElementById('resultCarbon').style.display = 'block';
    
    // Atualizar preços com bônus
    atualizarPrecosComBonus();
};

// Função para atualizar preços com bônus baseado na pegada
const atualizarPrecosComBonus = () => {
    let bonus = 1.0;
    
    if (pegadaAtualCO2 > 0) {
        if (pegadaAtualCO2 <= 500) bonus = 1.12;   // +12%
        else if (pegadaAtualCO2 <= 1200) bonus = 1.07; // +7%
        else if (pegadaAtualCO2 <= 2500) bonus = 1.03; // +3%
        else bonus = 1.0;
    }
    
    // Preços base
    let precoBaseSoja = 132.50;
    let precoBaseMilho = 62.80;
    let precoBaseCafe = 1220.00;
    
    // Variação aleatória do mercado
    let variacao = () => 1 + (Math.random() * 0.08 - 0.03);
    
    let precoSojaFinal = (precoBaseSoja * variacao() * bonus).toFixed(2);
    let precoMilhoFinal = (precoBaseMilho * variacao() * bonus).toFixed(2);
    let precoCafeFinal = (precoBaseCafe * variacao() * bonus).toFixed(2);
    
    document.getElementById('precoSoja').innerHTML = `R$ ${precoSojaFinal}`;
    document.getElementById('precoMilho').innerHTML = `R$ ${precoMilhoFinal}`;
    document.getElementById('precoCafe').innerHTML = `R$ ${precoCafeFinal}`;
    
    let bonusText = bonus > 1 ? ` (Bônus verde: +${Math.round((bonus-1)*100)}%)` : "";
    const btnPrecos = document.getElementById('atualizarPrecos');
    if (btnPrecos) {
        btnPrecos.innerHTML = `<i class="fas fa-sync-alt"></i> Atualizar cotações${bonusText}`;
    }
};

// Função para atualizar previsão do tempo
const atualizarPrevisaoTempo = () => {
    const condicoes = ["☀️ Ensolarado", "⛅ Parcialmente nublado", "🌧️ Chuva leve", "🌦️ Pancadas isoladas", "🌥️ Nublado"];
    const tempMax = [27, 29, 31, 26, 30];
    const tempMin = [16, 18, 19, 17, 18];
    const umidade = ["58%", "65%", "82%", "70%", "63%"];
    const vento = ["8 km/h", "12 km/h", "15 km/h", "9 km/h", "11 km/h"];
    
    const randomIdx = Math.floor(Math.random() * condicoes.length);
    const randomIdxAmanha = Math.floor(Math.random() * condicoes.length);
    
    // Hoje
    const climaHojeElem = document.getElementById('climaHoje');
    const chuvaHojeElem = document.getElementById('chuvaHoje');
    if (climaHojeElem) {
        climaHojeElem.innerHTML = `${condicoes[randomIdx]} ${tempMax[randomIdx]}°C / ${tempMin[randomIdx]}°C, umidade ${umidade[randomIdx]}`;
        chuvaHojeElem.innerHTML = `🌧️ Prob. chuva: ${Math.floor(Math.random() * 40)}%`;
    }
    
    // Amanhã
    const climaAmanhaElem = document.getElementById('climaAmanha');
    const chuvaAmanhaElem = document.getElementById('chuvaAmanha');
    if (climaAmanhaElem) {
        climaAmanhaElem.innerHTML = `${condicoes[randomIdxAmanha]} ${tempMax[randomIdxAmanha]+1}°C / ${tempMin[randomIdxAmanha]}°C`;
        chuvaAmanhaElem.innerHTML = `💨 Vento ${vento[randomIdx]}`;
    }
    
    // Próximos dias
    const clima3diasElem = document.getElementById('clima3dias');
    if (clima3diasElem) {
        clima3diasElem.innerHTML = `🌤️ Tendência estável, possibilidade de ${Math.random() > 0.6 ? "chuva ao final do dia" : "sol entre nuvens"}`;
    }
    
    // Índice UV
    const uvIndexElem = document.getElementById('uvIndex');
    if (uvIndexElem) {
        uvIndexElem.innerHTML = `Índice UV ${Math.floor(Math.random() * 4 + 5)} (médio-alto)`;
    }
    
    // Dica climática
    const dicasClima = [
        "Aproveite a janela de clima seco para pulverização.",
        "Evite aplicar defensivos antes de chuvas previstas.",
        "Umidade alta favorece fungos; monitore lavoura.",
        "Próximos 3 dias bom para plantio de cobertura.",
        "Condições favoráveis para colheita nos próximos dias."
    ];
    const dicaClimaElem = document.getElementById('dicaClima');
    if (dicaClimaElem) {
        dicaClimaElem.innerHTML = dicasClima[Math.floor(Math.random() * dicasClima.length)];
    }
};

// Lista de missões
const missoesBase = [
    "🌱 Reduza 10% do consumo: treine operadores em boas práticas.",
    "🔧 Calibre pneus semanalmente para diminuir atrito e emissões.",
    "🌳 Plante um corredor ecológico com 30 árvores nativas.",
    "⏱️ Elimine marcha lenta: desligue o motor em paradas >5min.",
    "📊 Adote biodiesel mistura B20 e economize até 18% de CO₂.",
    "🚜 Faça manutenção preventiva do filtro de ar e bicos injetores.",
    "💡 Instale placas solares no galpão para energia limpa.",
    "🏆 Compartilhe sua nota ecológica: inspire outros produtores!",
    "📱 Use app de monitoramento de consumo para identificar desperdícios.",
    "🌾 Adote rotação de culturas para melhorar o sequestro de carbono no solo."
];

const atualizarMissoes = () => {
    const lista = document.getElementById('listaMissoes');
    if (!lista) return;
    
    const missoesAleatorias = [...missoesBase].sort(() => 0.5 - Math.random()).slice(0, 4);
    lista.innerHTML = missoesAleatorias.map(m => `<li><i class="fas fa-check-circle" style="color:#2b7a4b;"></i> ${m}</li>`).join('');
};

// Configurar navegação entre abas
const setupNavigation = () => {
    const tabs = document.querySelectorAll('.tab-btn');
    const pages = document.querySelectorAll('.page');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const pageId = tab.getAttribute('data-page');
            pages.forEach(page => page.classList.remove('active-page'));
            const targetPage = document.getElementById(pageId);
            if (targetPage) targetPage.classList.add('active-page');
            
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Ações específicas ao mudar de página
            if (pageId === 'precos') atualizarPrecosComBonus();
            if (pageId === 'clima') atualizarPrevisaoTempo();
            if (pageId === 'dicas') atualizarMissoes();
        });
    });
};

// Inicializar eventos e dados quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    // Configurar navegação
    setupNavigation();
    
    // Botão calcular
    const calcularBtn = document.getElementById('calcularBtn');
    if (calcularBtn) {
        calcularBtn.addEventListener('click', calcularImpacto);
    }
    
    // Botão atualizar preços
    const atualizarPrecosBtn = document.getElementById('atualizarPrecos');
    if (atualizarPrecosBtn) {
        atualizarPrecosBtn.addEventListener('click', () => atualizarPrecosComBonus());
    }
    
    // Botão atualizar clima
    const atualizarClimaBtn = document.getElementById('atualizarClimaBtn');
    if (atualizarClimaBtn) {
        atualizarClimaBtn.addEventListener('click', () => atualizarPrevisaoTempo());
    }
    
    // Botão nova missão
    const novaMissaoBtn = document.getElementById('novaMissaoBtn');
    if (novaMissaoBtn) {
        novaMissaoBtn.addEventListener('click', () => atualizarMissoes());
    }
    
    // Inicializar dados
    calcularImpacto();
    atualizarPrevisaoTempo();
    atualizarMissoes();
    
    // Atualização automática a cada 45 segundos
    setInterval(() => {
        const activePage = document.querySelector('.page.active-page');
        if (activePage && activePage.id === 'precos') {
            atualizarPrecosComBonus();
        }
        if (activePage && activePage.id === 'clima') {
            atualizarPrevisaoTempo();
        }
    }, 45000);
});