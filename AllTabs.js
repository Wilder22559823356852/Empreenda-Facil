// All Tab Components
import API from '../utils/api.js';
import stateManager from '../utils/state.js';

// ============= TAB 1: DADOS DA EMPRESA =============
export function renderDadosEmpresa() {
    const container = document.getElementById('tab-dados-empresa');
    const state = stateManager.getState();
    
    container.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">Informações Básicas da Empresa</h2>
        
        <div class="responsive-grid responsive-grid-2">
            <div class="form-group">
                <label class="form-label">Nome da Empresa *</label>
                <input type="text" id="nomeEmpresa" placeholder="Digite o nome da empresa" 
                    value="${state.nomeEmpresa}" class="form-input">
            </div>
            
            <div class="form-group">
                <label class="form-label">Ramo de Atividade *</label>
                <select id="ramoAtividade" class="form-select">
                    <option value="">Selecione o ramo</option>
                    <option value="restaurante">Restaurante</option>
                    <option value="cafe">Cafeteria</option>
                    <option value="lanchonete">Lanchonete</option>
                    <option value="padaria">Padaria</option>
                    <option value="supermercado">Supermercado</option>
                    <option value="loja-roupas">Loja de Roupas</option>
                    <option value="salao-beleza">Salão de Beleza</option>
                    <option value="academia">Academia</option>
                    <option value="farmacia">Farmácia</option>
                    <option value="pet-shop">Pet Shop</option>
                    <option value="oficina">Oficina Mecânica</option>
                    <option value="lava-jato">Lava-Jato</option>
                    <option value="mercadinho">Mercadinho</option>
                    <option value="barbearia">Barbearia</option>
                    <option value="pizzaria">Pizzaria</option>
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label">Estado *</label>
                <select id="estado" class="form-select">
                    <option value="">Selecione o estado</option>
                    ${Object.keys(API.custosRegionais).map(uf => 
                        `<option value="${uf}">${API.custosRegionais[uf].nome}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label">Cidade *</label>
                <input type="text" id="cidade" placeholder="Digite a cidade" 
                    value="${state.cidade}" class="form-input">
            </div>
            
            <div class="form-group">
                <label class="form-label">Capital Inicial (R$) *</label>
                <input type="number" id="capitalInicial" placeholder="Ex: 50000" 
                    value="${state.capitalInicial || ''}" class="form-input">
            </div>
            
            <div class="form-group">
                <label class="form-label">Número de Sócios *</label>
                <input type="number" id="numeroSocios" placeholder="Ex: 2" min="1"
                    value="${state.numeroSocios}" class="form-input">
            </div>
            
            <div class="form-group">
                <label class="form-label">Número de Funcionários *</label>
                <input type="number" id="numeroFuncionarios" placeholder="Ex: 5" min="0"
                    value="${state.numeroFuncionarios}" class="form-input">
            </div>
            
            <div class="form-group">
                <label class="form-label">Faturamento Mensal Previsto (R$) *</label>
                <input type="number" id="faturamentoPrevisto" placeholder="Ex: 30000" 
                    value="${state.faturamentoPrevisto || ''}" class="form-input">
            </div>
        </div>
        
        <div class="form-group mt-6">
            <label class="form-label">Descrição do Negócio</label>
            <textarea id="descricaoNegocio" rows="4" placeholder="Descreva brevemente o que sua empresa fará..."
                class="form-textarea">${state.descricaoNegocio}</textarea>
        </div>
        
        <div class="tab-navigation-buttons">
            <button class="tab-nav-button tab-nav-button-next" onclick="window.tabNav.nextTab()">
                Próximo: CNAEs →
            </button>
        </div>
    `;
    
    // Attach event listeners
    attachDadosEmpresaListeners();
}

function attachDadosEmpresaListeners() {
    document.getElementById('nomeEmpresa')?.addEventListener('change', (e) => {
        stateManager.setState({ nomeEmpresa: e.target.value });
    });
    
    document.getElementById('ramoAtividade')?.addEventListener('change', (e) => {
        stateManager.setState({ ramoAtividade: e.target.value });
        document.dispatchEvent(new CustomEvent('updateEquipamentos'));
    });
    
    document.getElementById('estado')?.addEventListener('change', (e) => {
        stateManager.setState({ estado: e.target.value });
        document.dispatchEvent(new CustomEvent('updateCustos'));
    });
    
    document.getElementById('cidade')?.addEventListener('change', (e) => {
        stateManager.setState({ cidade: e.target.value });
    });
    
    document.getElementById('capitalInicial')?.addEventListener('change', (e) => {
        stateManager.setState({ capitalInicial: parseFloat(e.target.value) || 0 });
    });
    
    document.getElementById('numeroSocios')?.addEventListener('change', (e) => {
        stateManager.setState({ numeroSocios: parseInt(e.target.value) || 1 });
    });
    
    document.getElementById('numeroFuncionarios')?.addEventListener('change', (e) => {
        stateManager.setState({ numeroFuncionarios: parseInt(e.target.value) || 0 });
        document.dispatchEvent(new CustomEvent('updateFuncionarios'));
    });
    
    document.getElementById('faturamentoPrevisto')?.addEventListener('change', (e) => {
        stateManager.setState({ faturamentoPrevisto: parseFloat(e.target.value) || 0 });
    });
    
    document.getElementById('descricaoNegocio')?.addEventListener('change', (e) => {
        stateManager.setState({ descricaoNegocio: e.target.value });
    });
}

// ============= TAB 2: CNAEs =============
let cnaesSecundariosCount = 0;

export function renderCNAEs() {
    const container = document.getElementById('tab-cnae');
    const state = stateManager.getState();
    
    container.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">Classificação CNAE</h2>
        
        <div class="info-box info-box-blue">
            <p><strong>O que é CNAE?</strong> É o código que identifica a atividade principal da sua empresa. 
            Digite palavras-chave sobre o que sua empresa fará e selecione o CNAE mais adequado.</p>
        </div>
        
        <div class="mb-8">
            <label class="form-label">CNAE Principal *</label>
            <div class="relative">
                <input type="text" id="buscaCnaePrincipal" placeholder="Digite o que sua empresa faz" 
                    class="form-input">
                <div id="sugestoesCnaePrincipal" class="suggestions-container hidden"></div>
            </div>
            <div id="cnaePrincipalSelecionado" class="mt-3">
                ${state.cnaePrincipal ? `
                    <div class="cnae-selected">
                        <div class="flex justify-between items-start">
                            <div>
                                <div class="cnae-selected-code">${state.cnaePrincipal.codigo}</div>
                                <div class="cnae-selected-description">${state.cnaePrincipal.descricao}</div>
                            </div>
                            <button onclick="window.removerCnaePrincipal()" class="text-red-400 hover:text-red-300">✕</button>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
        
        <div class="mb-6">
            <label class="form-label">CNAEs Secundários (opcional - até 4)</label>
            <p class="text-slate-400 text-sm mb-4">Atividades complementares que sua empresa também poderá realizar</p>
            
            <div id="cnaesSecundarios" class="space-y-4">
                ${state.cnaesSecundarios.map((cnae, index) => renderCnaeSecundario(cnae, index)).join('')}
            </div>
            
            ${state.cnaesSecundarios.length < 4 ? `
                <button onclick="window.adicionarCnaeSecundario()" class="btn btn-secondary mt-4">
                    + Adicionar CNAE Secundário
                </button>
            ` : ''}
        </div>
        
        <div class="tab-navigation-buttons">
            <button class="tab-nav-button tab-nav-button-prev" onclick="window.tabNav.prevTab()">
                ← Voltar
            </button>
            <button class="tab-nav-button tab-nav-button-next" onclick="window.tabNav.nextTab()">
                Próximo: Custos →
            </button>
        </div>
    `;
    
    attachCNAEListeners();
}

function renderCnaeSecundario(cnae, index) {
    return `
        <div id="cnaeSecundario${index}" class="border border-slate-600 rounded-lg p-4">
            <div class="flex justify-between items-center mb-2">
                <label class="text-slate-200 font-semibold">CNAE Secundário ${index + 1}</label>
                <button onclick="window.removerCnaeSecundario(${index})" class="text-red-400 hover:text-red-300">✕ Remover</button>
            </div>
            <div class="relative">
                <input type="text" id="buscaCnae${index}" placeholder="Digite para buscar" 
                    class="form-input">
                <div id="sugestoesCnae${index}" class="suggestions-container hidden"></div>
            </div>
            <div class="cnae-selecionado">
                ${cnae ? `
                    <div class="cnae-secondary-selected">
                        <div class="flex justify-between items-start">
                            <div>
                                <div class="cnae-secondary-code">${cnae.codigo}</div>
                                <div class="cnae-secondary-description">${cnae.descricao}</div>
                            </div>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function attachCNAEListeners() {
    const inputPrincipal = document.getElementById('buscaCnaePrincipal');
    if (inputPrincipal) {
        inputPrincipal.addEventListener('input', (e) => buscarCNAE('principal', e.target.value));
    }
}

function buscarCNAE(tipo, termo) {
    if (termo.length < 3) {
        document.getElementById(`sugestoesCnae${tipo === 'principal' ? 'Principal' : tipo}`)?.classList.add('hidden');
        return;
    }
    
    const resultados = API.buscarCNAEs(termo);
    const container = document.getElementById(`sugestoesCnae${tipo === 'principal' ? 'Principal' : tipo}`);
    
    if (!container) return;
    
    if (resultados.length === 0) {
        container.innerHTML = '<div class="p-4 text-slate-400">Nenhum CNAE encontrado</div>';
        container.classList.remove('hidden');
        return;
    }
    
    container.innerHTML = resultados.map(cnae => `
        <div class="suggestion-item" onclick="window.selecionarCNAE('${tipo}', '${cnae.codigo}', '${cnae.descricao.replace(/'/g, "\\'")}')">
            <div class="font-semibold text-blue-300">${cnae.codigo}</div>
            <div class="text-sm text-slate-300">${cnae.descricao}</div>
        </div>
    `).join('');
    
    container.classList.remove('hidden');
}

// Global functions for CNAE management
window.selecionarCNAE = function(tipo, codigo, descricao) {
    if (tipo === 'principal') {
        stateManager.setState({ cnaePrincipal: { codigo, descricao } });
        renderCNAEs();
    } else {
        const index = parseInt(tipo);
        const state = stateManager.getState();
        state.cnaesSecundarios[index] = { codigo, descricao };
        stateManager.setState({ cnaesSecundarios: state.cnaesSecundarios });
        renderCNAEs();
    }
};

window.removerCnaePrincipal = function() {
    stateManager.setState({ cnaePrincipal: null });
    renderCNAEs();
};

window.adicionarCnaeSecundario = function() {
    const state = stateManager.getState();
    if (state.cnaesSecundarios.length < 4) {
        state.cnaesSecundarios.push(null);
        stateManager.setState({ cnaesSecundarios: state.cnaesSecundarios });
        renderCNAEs();
    }
};

window.removerCnaeSecundario = function(index) {
    const state = stateManager.getState();
    state.cnaesSecundarios.splice(index, 1);
    stateManager.setState({ cnaesSecundarios: state.cnaesSecundarios });
    renderCNAEs();
};

// ============= TAB 3: CUSTOS =============
export function renderCustos() {
    const container = document.getElementById('tab-custos');
    const state = stateManager.getState();
    
    container.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">Custos de Abertura da Empresa</h2>
        
        <div class="mb-6">
            <button onclick="window.buscarCustosRegionais()" class="btn btn-success flex items-center gap-2">
                <span class="loading-spinner hidden" id="loadingCustos"></span>
                <span>🔍 Buscar Custos da Região</span>
            </button>
        </div>
        
        <div id="custosContainer" class="responsive-grid responsive-grid-3">
            <div class="text-slate-400 text-center col-span-full py-8">
                Clique no botão acima para buscar os custos da sua região
            </div>
        </div>
        
        <div class="mt-8 summary-card">
            <h3 class="summary-title">💵 Total de Custos de Abertura</h3>
            <div class="flex items-center justify-between">
                <span class="text-slate-200 text-lg">Total Estimado:</span>
                <span id="totalCustosAbertura" class="text-3xl font-bold text-white">R$ 0,00</span>
            </div>
        </div>
        
        <div class="tab-navigation-buttons">
            <button class="tab-nav-button tab-nav-button-prev" onclick="window.tabNav.prevTab()">
                ← Voltar
            </button>
            <button class="tab-nav-button tab-nav-button-next" onclick="window.tabNav.nextTab()">
                Próximo: Funcionários →
            </button>
        </div>
    `;
}

window.buscarCustosRegionais = function() {
    const state = stateManager.getState();
    
    if (!state.estado) {
        alert('Por favor, selecione um estado na primeira aba');
        return;
    }
    
    const loadingBtn = document.getElementById('loadingCustos');
    if (loadingBtn) loadingBtn.classList.remove('hidden');
    
    setTimeout(() => {
        const resultado = API.calcularCustosAbertura(state.estado);
        const container = document.getElementById('custosContainer');
        
        container.innerHTML = Object.entries(resultado.custos).map(([nome, valores]) => `
            <div class="cost-card">
                <h4 class="cost-card-title">${nome}</h4>
                <div class="cost-card-range">
                    Faixa: R$ ${valores.min.toLocaleString('pt-BR')} - R$ ${valores.max.toLocaleString('pt-BR')}
                </div>
                <div class="cost-card-value">
                    Médio: R$ ${valores.medio.toLocaleString('pt-BR')}
                </div>
            </div>
        `).join('');
        
        document.getElementById('totalCustosAbertura').textContent = 
            'R$ ' + resultado.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
        
        stateManager.updateCustos('abertura', resultado.total);
        
        if (loadingBtn) loadingBtn.classList.add('hidden');
    }, 1500);
};

// Continue nos próximos arquivos...
