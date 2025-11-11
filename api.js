// API Module - Dados e funções de busca

export const API = {
    // ==================== DATABASE DE CNAEs ====================
    cnaes: [
        { codigo: '5611-2/01', descricao: 'Restaurantes e similares', palavrasChave: 'restaurante comida almoço jantar refeição gastronomia' },
        { codigo: '5611-2/03', descricao: 'Lanchonetes, casas de chá, de sucos e similares', palavrasChave: 'lanchonete lanche suco chá café snack' },
        { codigo: '5611-2/05', descricao: 'Bares e outros estabelecimentos especializados em servir bebidas', palavrasChave: 'bar bebida cerveja drink boteco pub' },
        { codigo: '5620-1/01', descricao: 'Fornecimento de alimentos preparados preponderantemente para empresas', palavrasChave: 'catering buffet eventos festas fornecimento' },
        { codigo: '4711-3/01', descricao: 'Comércio varejista de mercadorias em geral, com predominância de produtos alimentícios - hipermercados', palavrasChave: 'supermercado hipermercado mercado alimentos varejo' },
        { codigo: '4712-1/00', descricao: 'Comércio varejista de mercadorias em geral, com predominância de produtos alimentícios - minimercados', palavrasChave: 'mercadinho mercearia armazém mini mercado' },
        { codigo: '4713-0/02', descricao: 'Lojas de variedades, exceto lojas de departamentos ou magazines', palavrasChave: 'loja variedades bazar utilidades' },
        { codigo: '4751-2/01', descricao: 'Comércio varejista especializado de equipamentos e suprimentos de informática', palavrasChave: 'informática computador notebook eletrônicos tecnologia' },
        { codigo: '4753-9/00', descricao: 'Comércio varejista especializado de eletrodomésticos e equipamentos de áudio e vídeo', palavrasChave: 'eletrodoméstico tv som geladeira fogão' },
        { codigo: '4781-4/00', descricao: 'Comércio varejista de artigos do vestuário e acessórios', palavrasChave: 'roupa vestuário moda loja roupas boutique' },
        { codigo: '4782-2/01', descricao: 'Comércio varejista de calçados', palavrasChave: 'sapato calçado tênis sandália bota' },
        { codigo: '9602-5/01', descricao: 'Cabeleireiros, manicure e pedicure', palavrasChave: 'salão beleza cabeleireiro manicure pedicure' },
        { codigo: '9602-5/02', descricao: 'Atividades de estética e outros serviços de cuidados com a beleza', palavrasChave: 'estética spa clínica beleza' },
        { codigo: '9313-1/00', descricao: 'Atividades de condicionamento físico', palavrasChave: 'academia fitness ginástica musculação' },
        { codigo: '4771-7/01', descricao: 'Comércio varejista de produtos farmacêuticos, sem manipulação de fórmulas', palavrasChave: 'farmácia drogaria remédio medicamento' },
        { codigo: '4772-5/00', descricao: 'Comércio varejista de cosméticos, produtos de perfumaria e de higiene pessoal', palavrasChave: 'perfumaria cosmético maquiagem higiene' },
        { codigo: '9609-2/02', descricao: 'Atividades de serviços de cuidados de animais', palavrasChave: 'pet shop animal cachorro gato veterinário' },
        { codigo: '4520-0/01', descricao: 'Serviços de manutenção e reparação mecânica de veículos automotores', palavrasChave: 'oficina mecânica carro conserto manutenção' },
        { codigo: '4520-0/07', descricao: 'Serviços de lavagem, lubrificação e polimento de veículos automotores', palavrasChave: 'lava-jato lavagem carro polimento' },
        { codigo: '1091-1/01', descricao: 'Fabricação de produtos de panificação industrial', palavrasChave: 'padaria pão bolo confeitaria panificação' },
        { codigo: '9602-5/03', descricao: 'Atividades de barbear e outros serviços de tratamento de cabelo e pelos', palavrasChave: 'barbearia barbeiro cabelo barba' },
        { codigo: '5611-2/04', descricao: 'Bares e outros estabelecimentos especializados em servir bebidas, sem entretenimento', palavrasChave: 'pizzaria pizza italiana' }
    ],
    
    // ==================== EQUIPAMENTOS POR RAMO ====================
    equipamentos: {
        'restaurante': [
            { nome: 'Fogão Industrial 6 Bocas', precoMin: 2500, precoMax: 5000 },
            { nome: 'Geladeira Industrial', precoMin: 3000, precoMax: 6000 },
            { nome: 'Freezer Horizontal', precoMin: 2000, precoMax: 4000 },
            { nome: 'Chapa para Lanches', precoMin: 1500, precoMax: 3000 },
            { nome: 'Fritadeira Elétrica', precoMin: 800, precoMax: 2000 },
            { nome: 'Liquidificador Industrial', precoMin: 500, precoMax: 1200 },
            { nome: 'Processador de Alimentos', precoMin: 800, precoMax: 2500 },
            { nome: 'Mesa Inox', precoMin: 600, precoMax: 1500 },
            { nome: 'Prateleiras e Estantes', precoMin: 400, precoMax: 1000 },
            { nome: 'Utensílios Diversos', precoMin: 1000, precoMax: 3000 },
            { nome: 'Balcão Refrigerado', precoMin: 2500, precoMax: 5000 },
            { nome: 'Exaustor e Coifa', precoMin: 1000, precoMax: 2500 }
        ],
        'cafe': [
            { nome: 'Máquina de Café Espresso Profissional', precoMin: 5000, precoMax: 15000 },
            { nome: 'Moedor de Café', precoMin: 800, precoMax: 2500 },
            { nome: 'Geladeira para Bebidas', precoMin: 2000, precoMax: 4000 },
            { nome: 'Vitrine Refrigerada para Doces', precoMin: 2500, precoMax: 5000 },
            { nome: 'Forno Elétrico', precoMin: 500, precoMax: 1500 },
            { nome: 'Liquidificador', precoMin: 300, precoMax: 800 },
            { nome: 'Batedeira Industrial', precoMin: 1000, precoMax: 2500 },
            { nome: 'Balcão de Atendimento', precoMin: 1500, precoMax: 3500 },
            { nome: 'Mesas e Cadeiras (10 jogos)', precoMin: 3000, precoMax: 6000 }
        ],
        'lanchonete': [
            { nome: 'Chapa Elétrica/Gás', precoMin: 1500, precoMax: 3500 },
            { nome: 'Fritadeira Elétrica', precoMin: 800, precoMax: 2000 },
            { nome: 'Geladeira Expositora', precoMin: 2500, precoMax: 4500 },
            { nome: 'Freezer', precoMin: 2000, precoMax: 3500 },
            { nome: 'Estufa para Salgados', precoMin: 500, precoMax: 1200 },
            { nome: 'Liquidificador Industrial', precoMin: 500, precoMax: 1200 },
            { nome: 'Micro-ondas', precoMin: 300, precoMax: 800 },
            { nome: 'Balcão Refrigerado', precoMin: 2000, precoMax: 4000 }
        ],
        'padaria': [
            { nome: 'Forno Industrial', precoMin: 8000, precoMax: 20000 },
            { nome: 'Masseira', precoMin: 3000, precoMax: 7000 },
            { nome: 'Cilindro para Massas', precoMin: 2000, precoMax: 4000 },
            { nome: 'Batedeira Industrial', precoMin: 2000, precoMax: 5000 },
            { nome: 'Divisora de Massas', precoMin: 3000, precoMax: 6000 },
            { nome: 'Modeladora', precoMin: 2500, precoMax: 5000 },
            { nome: 'Geladeira Industrial', precoMin: 3000, precoMax: 6000 },
            { nome: 'Balcão Expositor', precoMin: 2000, precoMax: 4000 },
            { nome: 'Prateleiras e Estantes', precoMin: 1000, precoMax: 2500 }
        ],
        'supermercado': [
            { nome: 'Gôndolas (10 unidades)', precoMin: 8000, precoMax: 15000 },
            { nome: 'Geladeiras Expositoras (3 unidades)', precoMin: 9000, precoMax: 18000 },
            { nome: 'Freezers Horizontais (2 unidades)', precoMin: 6000, precoMax: 12000 },
            { nome: 'Balcão de Frios', precoMin: 3000, precoMax: 6000 },
            { nome: 'Balanças (3 unidades)', precoMin: 1500, precoMax: 3000 },
            { nome: 'Sistema PDV (2 caixas)', precoMin: 5000, precoMax: 10000 },
            { nome: 'Carrinhos de Compras (10 unidades)', precoMin: 2000, precoMax: 4000 },
            { nome: 'Cestas (20 unidades)', precoMin: 800, precoMax: 1500 }
        ],
        'loja-roupas': [
            { nome: 'Araras para Roupas (10 unidades)', precoMin: 2000, precoMax: 4000 },
            { nome: 'Manequins (5 unidades)', precoMin: 1000, precoMax: 2500 },
            { nome: 'Espelhos Grandes (3 unidades)', precoMin: 600, precoMax: 1500 },
            { nome: 'Provadores (2 unidades)', precoMin: 1500, precoMax: 3000 },
            { nome: 'Balcão de Atendimento', precoMin: 1000, precoMax: 2500 },
            { nome: 'Sistema PDV', precoMin: 2500, precoMax: 5000 },
            { nome: 'Prateleiras e Nichos', precoMin: 1500, precoMax: 3000 }
        ],
        'salao-beleza': [
            { nome: 'Cadeiras de Cabeleireiro (3 unidades)', precoMin: 3000, precoMax: 6000 },
            { nome: 'Lavatórios (2 unidades)', precoMin: 2000, precoMax: 4000 },
            { nome: 'Secadores Profissionais (3 unidades)', precoMin: 900, precoMax: 2100 },
            { nome: 'Chapinha e Modeladores', precoMin: 600, precoMax: 1500 },
            { nome: 'Espelhos (3 unidades)', precoMin: 600, precoMax: 1200 },
            { nome: 'Maca para Estética', precoMin: 1000, precoMax: 2500 },
            { nome: 'Carrinho Auxiliar', precoMin: 300, precoMax: 800 },
            { nome: 'Esterilizador', precoMin: 400, precoMax: 1000 }
        ],
        'academia': [
            { nome: 'Esteiras (3 unidades)', precoMin: 9000, precoMax: 18000 },
            { nome: 'Bicicletas Ergométricas (3 unidades)', precoMin: 4500, precoMax: 9000 },
            { nome: 'Elípticos (2 unidades)', precoMin: 4000, precoMax: 8000 },
            { nome: 'Aparelhos de Musculação (10 unidades)', precoMin: 25000, precoMax: 50000 },
            { nome: 'Halteres e Anilhas', precoMin: 5000, precoMax: 10000 },
            { nome: 'Barras e Suportes', precoMin: 2000, precoMax: 4000 },
            { nome: 'Colchonetes (20 unidades)', precoMin: 1000, precoMax: 2000 },
            { nome: 'Espelhos', precoMin: 2000, precoMax: 4000 },
            { nome: 'Som Ambiente', precoMin: 1500, precoMax: 3000 }
        ],
        'farmacia': [
            { nome: 'Prateleiras e Gôndolas', precoMin: 8000, precoMax: 15000 },
            { nome: 'Geladeira para Medicamentos', precoMin: 3000, precoMax: 6000 },
            { nome: 'Balcão de Atendimento', precoMin: 2000, precoMax: 4000 },
            { nome: 'Sistema PDV Farmacêutico', precoMin: 5000, precoMax: 10000 },
            { nome: 'Cofre para Controlados', precoMin: 1000, precoMax: 2500 },
            { nome: 'Ar Condicionado', precoMin: 2000, precoMax: 4000 }
        ],
        'pet-shop': [
            { nome: 'Mesa de Tosa', precoMin: 800, precoMax: 2000 },
            { nome: 'Secador Industrial', precoMin: 1500, precoMax: 3000 },
            { nome: 'Banheira de Banho', precoMin: 1000, precoMax: 2500 },
            { nome: 'Máquina de Tosa', precoMin: 500, precoMax: 1500 },
            { nome: 'Gaiolas e Canis (5 unidades)', precoMin: 2000, precoMax: 4000 },
            { nome: 'Prateleiras para Produtos', precoMin: 2000, precoMax: 4000 },
            { nome: 'Balcão de Atendimento', precoMin: 1000, precoMax: 2000 }
        ],
        'oficina': [
            { nome: 'Elevador Automotivo', precoMin: 15000, precoMax: 30000 },
            { nome: 'Compressor de Ar', precoMin: 2000, precoMax: 5000 },
            { nome: 'Macaco Hidráulico', precoMin: 1000, precoMax: 2500 },
            { nome: 'Alinhador de Direção', precoMin: 8000, precoMax: 15000 },
            { nome: 'Balanceadora de Rodas', precoMin: 5000, precoMax: 10000 },
            { nome: 'Scanner Automotivo', precoMin: 2000, precoMax: 5000 },
            { nome: 'Ferramentas Diversas', precoMin: 5000, precoMax: 10000 },
            { nome: 'Bancada de Trabalho', precoMin: 1500, precoMax: 3000 }
        ],
        'lava-jato': [
            { nome: 'Lavadora de Alta Pressão (2 unidades)', precoMin: 3000, precoMax: 6000 },
            { nome: 'Aspirador Industrial', precoMin: 1500, precoMax: 3000 },
            { nome: 'Enceradeira/Politriz', precoMin: 800, precoMax: 2000 },
            { nome: 'Compressor de Ar', precoMin: 1500, precoMax: 3000 },
            { nome: 'Tanque e Sistema de Água', precoMin: 2000, precoMax: 4000 }
        ],
        'mercadinho': [
            { nome: 'Gôndolas (6 unidades)', precoMin: 5000, precoMax: 10000 },
            { nome: 'Geladeira Expositora (2 unidades)', precoMin: 6000, precoMax: 12000 },
            { nome: 'Freezer Horizontal', precoMin: 3000, precoMax: 6000 },
            { nome: 'Balança Digital', precoMin: 500, precoMax: 1000 },
            { nome: 'Sistema PDV', precoMin: 3000, precoMax: 6000 },
            { nome: 'Cestas (15 unidades)', precoMin: 600, precoMax: 1200 }
        ],
        'barbearia': [
            { nome: 'Cadeiras de Barbeiro (2 unidades)', precoMin: 3000, precoMax: 6000 },
            { nome: 'Espelhos (2 unidades)', precoMin: 400, precoMax: 800 },
            { nome: 'Lavatório', precoMin: 800, precoMax: 1500 },
            { nome: 'Máquinas de Corte Profissionais (3 unidades)', precoMin: 900, precoMax: 2100 },
            { nome: 'Navalhas e Tesouras', precoMin: 300, precoMax: 800 },
            { nome: 'Esterilizador', precoMin: 300, precoMax: 700 },
            { nome: 'Carrinho Auxiliar', precoMin: 200, precoMax: 500 }
        ],
        'pizzaria': [
            { nome: 'Forno para Pizza', precoMin: 5000, precoMax: 12000 },
            { nome: 'Masseira', precoMin: 2000, precoMax: 4000 },
            { nome: 'Geladeira Industrial', precoMin: 3000, precoMax: 6000 },
            { nome: 'Freezer', precoMin: 2000, precoMax: 4000 },
            { nome: 'Mesa Inox', precoMin: 800, precoMax: 1500 },
            { nome: 'Balcão Refrigerado', precoMin: 2500, precoMax: 5000 },
            { nome: 'Liquidificador Industrial', precoMin: 500, precoMax: 1200 }
        ]
    },
    
    // ==================== CUSTOS REGIONAIS ====================
    custosRegionais: {
        'SP': { multiplicador: 1.2, nome: 'São Paulo' },
        'RJ': { multiplicador: 1.15, nome: 'Rio de Janeiro' },
        'MG': { multiplicador: 1.0, nome: 'Minas Gerais' },
        'ES': { multiplicador: 1.05, nome: 'Espírito Santo' },
        'PR': { multiplicador: 1.0, nome: 'Paraná' },
        'SC': { multiplicador: 1.05, nome: 'Santa Catarina' },
        'RS': { multiplicador: 1.1, nome: 'Rio Grande do Sul' },
        'DF': { multiplicador: 1.15, nome: 'Distrito Federal' },
        'GO': { multiplicador: 0.95, nome: 'Goiás' },
        'MT': { multiplicador: 0.95, nome: 'Mato Grosso' },
        'MS': { multiplicador: 0.95, nome: 'Mato Grosso do Sul' },
        'BA': { multiplicador: 0.90, nome: 'Bahia' },
        'CE': { multiplicador: 0.85, nome: 'Ceará' },
        'PE': { multiplicador: 0.90, nome: 'Pernambuco' },
        'PA': { multiplicador: 0.90, nome: 'Pará' },
        'AM': { multiplicador: 0.95, nome: 'Amazonas' },
        'MA': { multiplicador: 0.80, nome: 'Maranhão' },
        'PI': { multiplicador: 0.80, nome: 'Piauí' },
        'RN': { multiplicador: 0.85, nome: 'Rio Grande do Norte' },
        'PB': { multiplicador: 0.85, nome: 'Paraíba' },
        'AL': { multiplicador: 0.85, nome: 'Alagoas' },
        'SE': { multiplicador: 0.85, nome: 'Sergipe' },
        'TO': { multiplicador: 0.85, nome: 'Tocantins' },
        'RO': { multiplicador: 0.90, nome: 'Rondônia' },
        'AC': { multiplicador: 0.90, nome: 'Acre' },
        'AP': { multiplicador: 0.90, nome: 'Amapá' },
        'RR': { multiplicador: 0.90, nome: 'Roraima' }
    },
    
    // ==================== CUSTOS BASE DE ABERTURA ====================
    custosBase: {
        'Registro na Junta Comercial': { min: 300, max: 800 },
        'Alvará de Funcionamento': { min: 500, max: 1500 },
        'Licença Sanitária': { min: 400, max: 1200 },
        'Corpo de Bombeiros': { min: 300, max: 1000 },
        'IPTU e Taxas Municipais': { min: 200, max: 600 },
        'Contabilidade (3 meses)': { min: 900, max: 2400 },
        'Registro de Marca': { min: 500, max: 1500 },
        'Impressão de Documentos': { min: 200, max: 500 }
    },
    
    // ==================== FUNÇÕES DE BUSCA ====================
    
    // Buscar CNAEs
    buscarCNAEs(termo) {
        if (!termo || termo.length < 3) return [];
        
        termo = termo.toLowerCase();
        return this.cnaes.filter(cnae => 
            cnae.palavrasChave.toLowerCase().includes(termo) || 
            cnae.descricao.toLowerCase().includes(termo)
        ).slice(0, 10);
    },
    
    // Obter equipamentos por ramo
    getEquipamentosPorRamo(ramo, estado = null) {
        const equipamentos = this.equipamentos[ramo] || [];
        const multiplicador = estado ? (this.custosRegionais[estado]?.multiplicador || 1.0) : 1.0;
        
        return equipamentos.map(equip => ({
            ...equip,
            precoMin: Math.round(equip.precoMin * multiplicador),
            precoMax: Math.round(equip.precoMax * multiplicador),
            precoMedio: Math.round(((equip.precoMin + equip.precoMax) / 2) * multiplicador)
        }));
    },
    
    // Calcular custos de abertura
    calcularCustosAbertura(estado) {
        const multiplicador = this.custosRegionais[estado]?.multiplicador || 1.0;
        const custos = {};
        let total = 0;
        
        for (const [nome, valores] of Object.entries(this.custosBase)) {
            const custoMin = Math.round(valores.min * multiplicador);
            const custoMax = Math.round(valores.max * multiplicador);
            const custoMedio = Math.round((custoMin + custoMax) / 2);
            
            custos[nome] = {
                min: custoMin,
                max: custoMax,
                medio: custoMedio
            };
            
            total += custoMedio;
        }
        
        return {
            custos,
            total
        };
    },
    
    // Calcular custos de funcionários
    calcularCustosFuncionarios(numeroFuncionarios, salarioMedio = 1500) {
        const funcionarios = [];
        let totalSalarios = 0;
        let totalEncargos = 0;
        let totalBeneficios = 0;
        
        for (let i = 0; i < numeroFuncionarios; i++) {
            const salario = salarioMedio;
            const inss = salario * 0.20; // INSS patronal
            const fgts = salario * 0.08; // FGTS
            const valeTransporte = 200;
            const valeAlimentacao = 300;
            const custoTotal = salario + inss + fgts + valeTransporte + valeAlimentacao;
            
            funcionarios.push({
                numero: i + 1,
                salario,
                inss,
                fgts,
                valeTransporte,
                valeAlimentacao,
                custoTotal
            });
            
            totalSalarios += salario;
            totalEncargos += inss + fgts;
            totalBeneficios += valeTransporte + valeAlimentacao;
        }
        
        return {
            funcionarios,
            totalSalarios,
            totalEncargos,
            totalBeneficios,
            totalMensal: totalSalarios + totalEncargos + totalBeneficios
        };
    }
};

export default API;
