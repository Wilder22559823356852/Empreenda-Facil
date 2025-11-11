// Main Application File
import TabNavigation from '../components/TabNavigation.js';
import { renderDadosEmpresa, renderCNAEs, renderCustos } from '../components/AllTabs.js';
import { renderFuncionarios, renderEquipamentos, renderAnalise } from '../components/RemainingTabs.js';
import stateManager from '../utils/state.js';

class EmpreendaFacilApp {
    constructor() {
        this.tabNav = null;
        this.init();
    }
    
    init() {
        console.log('🚀 Iniciando Empreenda Fácil...');
        
        // Carregar estado salvo
        stateManager.loadFromLocalStorage();
        
        // Inicializar navegação de tabs
        this.tabNav = new TabNavigation();
        window.tabNav = this.tabNav;
        
        // Renderizar todas as tabs
        this.renderAllTabs();
        
        // Configurar event listeners globais
        this.setupEventListeners();
        
        // Expor métodos globais
        window.app = this;
        
        console.log('✅ Aplicação iniciada com sucesso!');
    }
    
    renderAllTabs() {
        renderDadosEmpresa();
        renderCNAEs();
        renderCustos();
        renderFuncionarios();
        renderEquipamentos();
        renderAnalise();
    }
    
    setupEventListeners() {
        // Listener para atualizar equipamentos quando o ramo mudar
        document.addEventListener('updateEquipamentos', () => {
            renderEquipamentos();
        });
        
        // Listener para atualizar custos quando o estado mudar
        document.addEventListener('updateCustos', () => {
            renderCustos();
            renderEquipamentos();
        });
        
        // Listener para atualizar funcionários
        document.addEventListener('updateFuncionarios', () => {
            renderFuncionarios();
        });
        
        // Listener para calcular análise
        document.addEventListener('calculateAnalysis', () => {
            renderAnalise();
        });
        
        // Listener para mudanças de estado
        stateManager.subscribe((state) => {
            console.log('Estado atualizado:', state);
        });
    }
    
    // Exportar para PDF
    exportToPDF() {
        const state = stateManager.getState();
        
        // Validar dados
        const validation = stateManager.validate();
        if (!validation.valid) {
            alert('Por favor, preencha todos os campos obrigatórios:\n\n' + validation.errors.join('\n'));
            return;
        }
        
        // Simular geração de PDF
        const custosAbertura = state.custos.abertura || 0;
        const custosEquipamentos = state.custos.equipamentos || 0;
        const custosFuncionariosMensal = state.custos.funcionariosMensal || 0;
        const capitalGiro = custosFuncionariosMensal * 3;
        const investimentoTotal = custosAbertura + custosEquipamentos + capitalGiro;
        
        // Criar conteúdo do PDF
        let pdfContent = `
═══════════════════════════════════════════════════════════
        ANÁLISE DE ABERTURA DE EMPRESA
═══════════════════════════════════════════════════════════

DADOS DA EMPRESA
────────────────────────────────────────────────────────────
Nome: ${state.nomeEmpresa}
Ramo: ${state.ramoAtividade}
Localização: ${state.cidade}, ${state.estado}
Número de Sócios: ${state.numeroSocios}
Número de Funcionários: ${state.numeroFuncionarios}
Capital Inicial: R$ ${state.capitalInicial.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Faturamento Previsto: R$ ${state.faturamentoPrevisto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

CNAE PRINCIPAL
────────────────────────────────────────────────────────────
${state.cnaePrincipal ? `${state.cnaePrincipal.codigo} - ${state.cnaePrincipal.descricao}` : 'Não informado'}

CNAE SECUNDÁRIOS
────────────────────────────────────────────────────────────
${state.cnaesSecundarios.filter(c => c).map(c => `${c.codigo} - ${c.descricao}`).join('\n') || 'Nenhum'}

INVESTIMENTO NECESSÁRIO
────────────────────────────────────────────────────────────
Custos de Abertura: R$ ${custosAbertura.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Equipamentos: R$ ${custosEquipamentos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Capital de Giro (3 meses): R$ ${capitalGiro.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

TOTAL PARA INICIAR: R$ ${investimentoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

CUSTOS MENSAIS
────────────────────────────────────────────────────────────
Funcionários: R$ ${custosFuncionariosMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

ANÁLISE DE VIABILIDADE
────────────────────────────────────────────────────────────
Capital Inicial: ${state.capitalInicial >= investimentoTotal ? '✓ SUFICIENTE' : '✗ INSUFICIENTE'}
${state.faturamentoPrevisto > 0 ? `Margem Operacional: ${((state.faturamentoPrevisto - custosFuncionariosMensal) / state.faturamentoPrevisto * 100).toFixed(1)}%` : ''}

════════════════════════════════════════════════════════════
Relatório gerado em: ${new Date().toLocaleString('pt-BR')}
Empreenda Fácil - Sistema de Análise de Abertura de Empresas
════════════════════════════════════════════════════════════
        `;
        
        // Criar blob e fazer download
        const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `analise-empresa-${state.nomeEmpresa.replace(/\s+/g, '-').toLowerCase()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        alert('✅ Relatório exportado com sucesso!\n\nNota: Em um ambiente de produção, isso geraria um PDF formatado.');
    }
    
    // Enviar por e-mail
    sendByEmail() {
        const validation = stateManager.validate();
        if (!validation.valid) {
            alert('Por favor, preencha todos os campos obrigatórios antes de enviar por e-mail.');
            return;
        }
        
        document.getElementById('modalEmail').classList.remove('hidden');
    }
    
    fecharModalEmail() {
        document.getElementById('modalEmail').classList.add('hidden');
    }
    
    confirmarEnvioEmail() {
        const email = document.getElementById('emailDestino').value;
        
        if (!email || !email.includes('@')) {
            alert('Por favor, insira um e-mail válido');
            return;
        }
        
        const state = stateManager.getState();
        
        // Simular envio
        console.log('Enviando e-mail para:', email);
        console.log('Dados:', state);
        
        alert(`✅ Análise enviada com sucesso para: ${email}\n\n📧 Em um ambiente de produção, isso enviaria um e-mail real com:\n\n• Relatório completo em PDF\n• Planilha de custos detalhada\n• Próximos passos recomendados\n• Links úteis para abertura de empresa`);
        
        this.fecharModalEmail();
    }
    
    // Limpar todos os dados
    clearAllData() {
        if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
            stateManager.clearState();
            this.renderAllTabs();
            alert('Todos os dados foram limpos com sucesso!');
        }
    }
    
    // Salvar rascunho
    saveDraft() {
        stateManager.saveToLocalStorage();
        alert('✅ Rascunho salvo com sucesso!');
    }
}

// Inicializar aplicação quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new EmpreendaFacilApp();
    });
} else {
    new EmpreendaFacilApp();
}

export default EmpreendaFacilApp;
