// State Manager - Gerenciamento centralizado do estado da aplicação

class StateManager {
    constructor() {
        this.state = {
            nomeEmpresa: '',
            ramoAtividade: '',
            estado: '',
            cidade: '',
            capitalInicial: 0,
            numeroSocios: 1,
            numeroFuncionarios: 0,
            faturamentoPrevisto: 0,
            descricaoNegocio: '',
            cnaePrincipal: null,
            cnaesSecundarios: [],
            custos: {
                abertura: 0,
                equipamentos: 0,
                funcionariosMensal: 0
            },
            equipamentos: [],
            funcionarios: []
        };
        
        this.listeners = [];
    }
    
    // Atualizar estado
    setState(updates) {
        this.state = { ...this.state, ...updates };
        this.notifyListeners();
        this.saveToLocalStorage();
    }
    
    // Obter estado completo
    getState() {
        return { ...this.state };
    }
    
    // Obter valor específico
    getValue(key) {
        return this.state[key];
    }
    
    // Atualizar custos
    updateCustos(tipo, valor) {
        this.state.custos[tipo] = valor;
        this.notifyListeners();
        this.saveToLocalStorage();
    }
    
    // Adicionar CNAE secundário
    addCnaeSecundario(cnae) {
        if (this.state.cnaesSecundarios.length < 4) {
            this.state.cnaesSecundarios.push(cnae);
            this.notifyListeners();
            this.saveToLocalStorage();
        }
    }
    
    // Remover CNAE secundário
    removeCnaeSecundario(index) {
        this.state.cnaesSecundarios.splice(index, 1);
        this.notifyListeners();
        this.saveToLocalStorage();
    }
    
    // Adicionar listener para mudanças de estado
    subscribe(listener) {
        this.listeners.push(listener);
    }
    
    // Notificar todos os listeners
    notifyListeners() {
        this.listeners.forEach(listener => listener(this.state));
    }
    
    // Salvar no localStorage
    saveToLocalStorage() {
        try {
            localStorage.setItem('empreendaFacilState', JSON.stringify(this.state));
        } catch (e) {
            console.error('Erro ao salvar no localStorage:', e);
        }
    }
    
    // Carregar do localStorage
    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('empreendaFacilState');
            if (saved) {
                this.state = JSON.parse(saved);
                this.notifyListeners();
            }
        } catch (e) {
            console.error('Erro ao carregar do localStorage:', e);
        }
    }
    
    // Limpar estado
    clearState() {
        this.state = {
            nomeEmpresa: '',
            ramoAtividade: '',
            estado: '',
            cidade: '',
            capitalInicial: 0,
            numeroSocios: 1,
            numeroFuncionarios: 0,
            faturamentoPrevisto: 0,
            descricaoNegocio: '',
            cnaePrincipal: null,
            cnaesSecundarios: [],
            custos: {
                abertura: 0,
                equipamentos: 0,
                funcionariosMensal: 0
            },
            equipamentos: [],
            funcionarios: []
        };
        this.notifyListeners();
        localStorage.removeItem('empreendaFacilState');
    }
    
    // Validar dados
    validate() {
        const errors = [];
        
        if (!this.state.nomeEmpresa) {
            errors.push('Nome da empresa é obrigatório');
        }
        
        if (!this.state.ramoAtividade) {
            errors.push('Ramo de atividade é obrigatório');
        }
        
        if (!this.state.estado) {
            errors.push('Estado é obrigatório');
        }
        
        if (!this.state.cidade) {
            errors.push('Cidade é obrigatória');
        }
        
        if (this.state.capitalInicial <= 0) {
            errors.push('Capital inicial deve ser maior que zero');
        }
        
        if (!this.state.cnaePrincipal) {
            errors.push('CNAE principal é obrigatório');
        }
        
        return {
            valid: errors.length === 0,
            errors
        };
    }
}

// Exportar instância única (Singleton)
const stateManager = new StateManager();
export default stateManager;
