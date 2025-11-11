// Tab Navigation Component

export class TabNavigation {
    constructor() {
        this.tabs = [
            { id: 'dados-empresa', label: '📋 Dados da Empresa', icon: '📋' },
            { id: 'cnae', label: '🏷️ CNAEs', icon: '🏷️' },
            { id: 'custos', label: '💰 Custos de Abertura', icon: '💰' },
            { id: 'funcionarios', label: '👥 Funcionários', icon: '👥' },
            { id: 'equipamentos', label: '🛠️ Equipamentos', icon: '🛠️' },
            { id: 'analise', label: '📊 Análise Final', icon: '📊' }
        ];
        
        this.currentTab = 'dados-empresa';
        this.init();
    }
    
    init() {
        this.render();
        this.attachEventListeners();
    }
    
    render() {
        const container = document.getElementById('tabsNavigation');
        if (!container) return;
        
        container.innerHTML = this.tabs.map(tab => `
            <button 
                id="btn-${tab.id}" 
                class="tab-button ${tab.id === this.currentTab ? 'active' : ''} px-6 py-3 rounded-lg font-semibold whitespace-nowrap"
                data-tab="${tab.id}">
                ${tab.label}
            </button>
        `).join('');
    }
    
    attachEventListeners() {
        this.tabs.forEach(tab => {
            const btn = document.getElementById(`btn-${tab.id}`);
            if (btn) {
                btn.addEventListener('click', () => this.changeTab(tab.id));
            }
        });
    }
    
    changeTab(tabId) {
        // Atualizar tab atual
        this.currentTab = tabId;
        
        // Remover active de todos os botões e conteúdos
        document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        // Adicionar active no botão e conteúdo selecionado
        const btn = document.getElementById(`btn-${tabId}`);
        const content = document.getElementById(`tab-${tabId}`);
        
        if (btn) btn.classList.add('active');
        if (content) content.classList.add('active');
        
        // Se for a aba de análise, disparar evento para calcular
        if (tabId === 'analise') {
            document.dispatchEvent(new CustomEvent('calculateAnalysis'));
        }
        
        // Scroll para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    nextTab() {
        const currentIndex = this.tabs.findIndex(tab => tab.id === this.currentTab);
        if (currentIndex < this.tabs.length - 1) {
            this.changeTab(this.tabs[currentIndex + 1].id);
        }
    }
    
    prevTab() {
        const currentIndex = this.tabs.findIndex(tab => tab.id === this.currentTab);
        if (currentIndex > 0) {
            this.changeTab(this.tabs[currentIndex - 1].id);
        }
    }
}

export default TabNavigation;
