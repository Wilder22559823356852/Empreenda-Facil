// Remaining Tab Components
import API from '../utils/api.js';
import stateManager from '../utils/state.js';

// ============= TAB 4: FUNCIONÁRIOS =============
export function renderFuncionarios() {
    const container = document.getElementById('tab-funcionarios');
    const state = stateManager.getState();
    
    if (state.numeroFuncionarios === 0) {
        container.innerHTML = `
            <h2 class="text-2xl font-bold text-white mb-6">Custos com Funcionários</h2>
            <div class="text-slate-400 text-center py-12">
                <p class="text-lg mb-4">Informe o número de funcionários na primeira aba para calcular os custos</p>
                <button onclick="window.tabNav.changeTab('dados-empresa')" class="btn btn-primary">
                    Ir para Dados da Empresa
                </button>
            </div>
        `;
        return;
    }
    
    const resultado = API.calcularCustosFuncionarios(state.numeroFuncionarios);
    
    container.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">Custos com Funcionários</h2>
        
        <div class="responsive-grid responsive-grid-2">
            ${resultado.funcionarios.map(func => `
                <div class="employee-card">
                    <h4 class="employee-card-title">Funcionário ${func.numero}</h4>
                    <div class="space-y-2 text-sm">
                        <div class="employee-detail-row">
                            <span class="employee-detail-label">Salário:</span>
                            <span class="employee-detail-value">R$ ${func.salario.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div class="employee-detail-row">
                            <span class="employee-detail-label">INSS Patronal (20%):</span>
                            <span class="employee-detail-value">R$ ${func.inss.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div class="employee-detail-row">
                            <span class="employee-detail-label">FGTS (8%):</span>
                            <span class="employee-detail-value">R$ ${func.fgts.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div class="employee-detail-row">
                            <span class="employee-detail-label">Vale Transporte:</span>
                            <span class="employee-detail-value">R$ ${func.valeTransporte.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div class="employee-detail-row">
                            <span class="employee-detail-label">Vale Alimentação:</span>
                            <span class="employee-detail-value">R$ ${func.valeAlimentacao.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <hr class="border-slate-600 my-2">
                        <div class="employee-detail-row">
                            <span class="employee-detail-label font-semibold">Custo Total:</span>
                            <span class="text-green-400 font-bold">R$ ${func.custoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="mt-8 summary-card gradient-green">
            <h3 class="summary-title">💰 Total de Custos Mensais com Funcionários</h3>
            <div class="summary-grid">
                <div class="summary-item">
                    <div class="summary-item-label">Salários Brutos</div>
                    <div class="summary-item-value">R$ ${resultado.totalSalarios.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Encargos</div>
                    <div class="summary-item-value">R$ ${resultado.totalEncargos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Benefícios</div>
                    <div class="summary-item-value">R$ ${resultado.totalBeneficios.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                </div>
            </div>
            <div class="mt-6 pt-6 border-t border-green-600">
                <div class="flex justify-between items-center">
                    <span class="text-xl text-white">Total Mensal:</span>
                    <span class="text-4xl font-bold text-white">R$ ${resultado.totalMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
            </div>
        </div>
        
        <div class="tab-navigation-buttons">
            <button class="tab-nav-button tab-nav-button-prev" onclick="window.tabNav.prevTab()">
                ← Voltar
            </button>
            <button class="tab-nav-button tab-nav-button-next" onclick="window.tabNav.nextTab()">
                Próximo: Equipamentos →
            </button>
        </div>
    `;
    
    stateManager.updateCustos('funcionariosMensal', resultado.totalMensal);
}

// ============= TAB 5: EQUIPAMENTOS =============
export function renderEquipamentos() {
    const container = document.getElementById('tab-equipamentos');
    const state = stateManager.getState();
    
    if (!state.ramoAtividade) {
        container.innerHTML = `
            <h2 class="text-2xl font-bold text-white mb-6">Equipamentos Necessários</h2>
            <div class="text-slate-400 text-center py-12">
                <p class="text-lg mb-4">Selecione o ramo de atividade na primeira aba para ver os equipamentos necessários</p>
                <button onclick="window.tabNav.changeTab('dados-empresa')" class="btn btn-primary">
                    Ir para Dados da Empresa
                </button>
            </div>
        `;
        return;
    }
    
    const equipamentos = API.getEquipamentosPorRamo(state.ramoAtividade, state.estado);
    const totalEquipamentos = equipamentos.reduce((sum, equip) => sum + equip.precoMedio, 0);
    
    container.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">Equipamentos Necessários</h2>
        
        <div class="info-box info-box-yellow mb-6">
            <p>Com base no ramo de atividade selecionado, listamos os principais equipamentos necessários com preços médios ${state.estado ? `para ${API.custosRegionais[state.estado].nome}` : ''}.</p>
        </div>
        
        <div class="responsive-grid responsive-grid-2">
            ${equipamentos.map(equip => `
                <div class="equipment-card">
                    <h4 class="text-white font-semibold mb-2">${equip.nome}</h4>
                    <div class="text-slate-300 text-sm mb-2">
                        Faixa: R$ ${equip.precoMin.toLocaleString('pt-BR')} - R$ ${equip.precoMax.toLocaleString('pt-BR')}
                    </div>
                    <div class="text-purple-400 font-bold text-lg">
                        Médio: R$ ${equip.precoMedio.toLocaleString('pt-BR')}
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="mt-8 summary-card gradient-purple">
            <h3 class="summary-title">🛠️ Total de Investimento em Equipamentos</h3>
            <div class="flex items-center justify-between">
                <span class="text-slate-200 text-lg">Total Estimado:</span>
                <span class="text-3xl font-bold text-white">R$ ${totalEquipamentos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
        </div>
        
        <div class="tab-navigation-buttons">
            <button class="tab-nav-button tab-nav-button-prev" onclick="window.tabNav.prevTab()">
                ← Voltar
            </button>
            <button class="tab-nav-button tab-nav-button-next" onclick="window.tabNav.nextTab()">
                Ver Análise Final →
            </button>
        </div>
    `;
    
    stateManager.updateCustos('equipamentos', totalEquipamentos);
}

// ============= TAB 6: ANÁLISE FINAL =============
let chartCustosIniciais = null;
let chartCustosMensais = null;

export function renderAnalise() {
    const container = document.getElementById('tab-analise');
    const state = stateManager.getState();
    
    const custosAbertura = state.custos.abertura || 0;
    const custosEquipamentos = state.custos.equipamentos || 0;
    const custosFuncionariosMensal = state.custos.funcionariosMensal || 0;
    const capitalGiro = custosFuncionariosMensal * 3;
    const investimentoTotal = custosAbertura + custosEquipamentos + capitalGiro;
    
    container.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">📊 Análise Final e Planejamento</h2>
        
        <!-- Resumo Executivo -->
        <div class="summary-card mb-8">
            <h3 class="summary-title">Resumo Executivo</h3>
            <div class="summary-grid">
                <div>
                    <strong>Empresa:</strong> ${state.nomeEmpresa || 'Não informado'}
                </div>
                <div>
                    <strong>Ramo:</strong> ${state.ramoAtividade || 'Não informado'}
                </div>
                <div>
                    <strong>Localização:</strong> ${state.cidade || 'Não informado'}, ${state.estado || 'Não informado'}
                </div>
                <div>
                    <strong>Sócios:</strong> ${state.numeroSocios}
                </div>
                <div>
                    <strong>Funcionários:</strong> ${state.numeroFuncionarios}
                </div>
                <div>
                    <strong>Faturamento Previsto:</strong> R$ ${state.faturamentoPrevisto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
            </div>
        </div>
        
        <!-- Gráficos -->
        <div class="responsive-grid responsive-grid-2 mb-8">
            <div class="chart-container">
                <h4 class="chart-title">Distribuição de Custos Iniciais</h4>
                <canvas id="chartCustosIniciais"></canvas>
            </div>
            
            <div class="chart-container">
                <h4 class="chart-title">Custos Mensais Operacionais</h4>
                <canvas id="chartCustosMensais"></canvas>
            </div>
        </div>
        
        <!-- Investimento Total -->
        <div class="summary-card gradient-green mb-8">
            <h3 class="summary-title">💵 Investimento Total Necessário</h3>
            <div class="summary-grid">
                <div class="summary-item">
                    <div class="summary-item-label">Custos de Abertura</div>
                    <div class="summary-item-value">R$ ${custosAbertura.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Equipamentos</div>
                    <div class="summary-item-value">R$ ${custosEquipamentos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Capital de Giro (3 meses)</div>
                    <div class="summary-item-value">R$ ${capitalGiro.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                </div>
            </div>
            <div class="mt-6 pt-6 border-t border-green-600">
                <div class="flex justify-between items-center">
                    <span class="text-xl text-white">TOTAL PARA INICIAR:</span>
                    <span class="text-4xl font-bold text-white">R$ ${investimentoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
            </div>
        </div>
        
        <!-- Análise de Viabilidade -->
        <div class="bg-slate-700 rounded-lg p-6 mb-8">
            <h3 class="text-xl font-bold text-white mb-4">✅ Análise de Viabilidade</h3>
            <div class="space-y-3">
                ${renderAnaliseViabilidade(state, investimentoTotal, custosFuncionariosMensal)}
            </div>
        </div>
        
        <!-- Próximos Passos -->
        <div class="bg-slate-700 rounded-lg p-6 mb-8">
            <h3 class="text-xl font-bold text-white mb-4">📝 Próximos Passos</h3>
            <ol class="next-steps-list">
                <li>Consultar um contador para formalização da empresa</li>
                <li>Obter os alvarás e licenças necessários</li>
                <li>Buscar financiamento ou investidores, se necessário</li>
                <li>Definir fornecedores e negociar preços</li>
                <li>Contratar funcionários e providenciar treinamento</li>
                <li>Adquirir equipamentos e preparar o espaço físico</li>
                <li>Planejar estratégias de marketing e divulgação</li>
                <li>Iniciar operações com planejamento financeiro rigoroso</li>
            </ol>
        </div>
        
        <!-- Ações -->
        <div class="flex flex-col sm:flex-row gap-4">
            <button onclick="window.tabNav.prevTab()" class="flex-1 btn btn-secondary">
                ← Voltar
            </button>
            <button onclick="window.app.exportToPDF()" class="flex-1 btn btn-danger">
                📄 Exportar PDF
            </button>
            <button onclick="window.app.sendByEmail()" class="flex-1 btn btn-success">
                📧 Enviar por E-mail
            </button>
        </div>
    `;
    
    // Criar gráficos após o DOM ser atualizado
    setTimeout(() => criarGraficos(custosAbertura, custosEquipamentos, capitalGiro, custosFuncionariosMensal), 100);
}

function renderAnaliseViabilidade(state, investimentoTotal, custosFuncionariosMensal) {
    let html = '';
    
    const capitalSuficiente = state.capitalInicial >= investimentoTotal;
    
    html += `
        <div class="viability-item ${capitalSuficiente ? 'viability-success' : 'viability-error'}">
            <span class="viability-icon">${capitalSuficiente ? '✅' : '❌'}</span>
            <span class="viability-text">
                Capital inicial ${capitalSuficiente ? 'suficiente' : 'insuficiente'}: 
                R$ ${state.capitalInicial.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} 
                ${capitalSuficiente ? '≥' : '<'} 
                R$ ${investimentoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
        </div>
    `;
    
    if (state.faturamentoPrevisto > 0) {
        const margemOperacional = ((state.faturamentoPrevisto - custosFuncionariosMensal) / state.faturamentoPrevisto * 100);
        const margemSaudavel = margemOperacional >= 20;
        
        html += `
            <div class="viability-item ${margemSaudavel ? 'viability-success' : 'viability-warning'}">
                <span class="viability-icon">${margemSaudavel ? '✅' : '⚠️'}</span>
                <span class="viability-text">
                    Margem operacional prevista: ${margemOperacional.toFixed(1)}% ${margemSaudavel ? '(saudável)' : '(atenção)'}
                </span>
            </div>
        `;
    }
    
    if (state.cnaePrincipal) {
        html += `
            <div class="viability-item viability-success">
                <span class="viability-icon">✅</span>
                <span class="viability-text">
                    CNAE principal definido: ${state.cnaePrincipal.codigo} - ${state.cnaePrincipal.descricao}
                </span>
            </div>
        `;
    }
    
    return html;
}

function criarGraficos(custosAbertura, custosEquipamentos, capitalGiro, custosFuncionariosMensal) {
    // Gráfico de Custos Iniciais
    const ctxInicial = document.getElementById('chartCustosIniciais');
    if (!ctxInicial) return;
    
    if (chartCustosIniciais) chartCustosIniciais.destroy();
    
    chartCustosIniciais = new Chart(ctxInicial, {
        type: 'doughnut',
        data: {
            labels: ['Custos de Abertura', 'Equipamentos', 'Capital de Giro'],
            datasets: [{
                data: [custosAbertura, custosEquipamentos, capitalGiro],
                backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#fff' }
                }
            }
        }
    });
    
    // Gráfico de Custos Mensais
    const ctxMensal = document.getElementById('chartCustosMensais');
    if (!ctxMensal) return;
    
    if (chartCustosMensais) chartCustosMensais.destroy();
    
    const aluguel = 2000;
    const agua = 200;
    const luz = 500;
    const internet = 150;
    const outros = 500;
    
    chartCustosMensais = new Chart(ctxMensal, {
        type: 'bar',
        data: {
            labels: ['Funcionários', 'Aluguel', 'Energia', 'Água', 'Internet', 'Outros'],
            datasets: [{
                label: 'Custos Mensais (R$)',
                data: [custosFuncionariosMensal, aluguel, luz, agua, internet, outros],
                backgroundColor: '#2563eb'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#fff' }
                },
                x: {
                    ticks: { color: '#fff' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#fff' }
                }
            }
        }
    });
}

export { criarGraficos };
