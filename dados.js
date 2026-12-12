// Chave utilizada no localStorage do navegador
const CHAVE_STORAGE = 'semed_chamados_ti_v1';

// Dados iniciais para demonstração do sistema no primeiro acesso
const chamadosIniciais = [
  {
    id: 1,
    protocolo: 'SEMED-2026-001',
    unidade: 'E.M. Nosso Lar I',
    solicitante: 'Ana Paula (Secretaria)',
    categoria: 'Rede / Internet',
    prioridade: 'Alta',
    descricao: 'Ponto de rede da secretaria sem conexão após queda de energia.',
    status: 'Aberto',
    dataAbertura: '09/12/2026 08:30'
  },
  {
    id: 2,
    protocolo: 'SEMED-2026-002',
    unidade: 'E.M. Silvestre Péricles',
    solicitante: 'Carlos Eduardo (Coordenação)',
    categoria: 'Computadores',
    prioridade: 'Média',
    descricao: 'Computador da sala dos professores não inicia o sistema operacional.',
    status: 'Em Atendimento',
    dataAbertura: '09/12/2026 10:15'
  },
  {
    id: 3,
    protocolo: 'SEMED-2026-003',
    unidade: 'Sede Administrativa SEMED - Setor RH',
    solicitante: 'Fernanda Lima',
    categoria: 'Impressoras',
    prioridade: 'Baixa',
    descricao: 'Configuração de impressora compartilhada na rede local.',
    status: 'Concluído',
    dataAbertura: '08/12/2026 14:20'
  }
];

function carregarChamados() {
  const salvos = localStorage.getItem(CHAVE_STORAGE);
  if (!salvos) {
    salvarChamados(chamadosIniciais);
    return chamadosIniciais;
  }
  return JSON.parse(salvos);
}

function salvarChamados(lista) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
}
