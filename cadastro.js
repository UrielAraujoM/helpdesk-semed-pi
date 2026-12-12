// Gera protocolo sequencial no padrão SEMED-2026-XXX
function gerarProtocolo(lista) {
  const proximoNumero = lista.length + 1;
  const numeroFormatado = String(proximoNumero).padStart(3, '0');
  return `SEMED-2026-${numeroFormatado}`;
}

function formatarDataAtual() {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, '0');
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const ano = agora.getFullYear();
  const hora = String(agora.getHours()).padStart(2, '0');
  const min = String(agora.getMinutes()).padStart(2, '0');
  return `${dia}/${mes}/${ano} ${hora}:${min}`;
}

document.getElementById('form-chamado').addEventListener('submit', function (evento) {
  evento.preventDefault();

  const unidade = document.getElementById('unidade').value.trim();
  const solicitante = document.getElementById('solicitante').value.trim();
  const categoria = document.getElementById('categoria').value;
  const prioridade = document.getElementById('prioridade').value;
  const descricao = document.getElementById('descricao').value.trim();

  if (!unidade || !solicitante || !categoria || !descricao) {
    alert('Preencha todos os campos obrigatórios.');
    return;
  }

  const listaAtual = carregarChamados();

  const novoChamado = {
    id: Date.now(),
    protocolo: gerarProtocolo(listaAtual),
    unidade: unidade,
    solicitante: solicitante,
    categoria: categoria,
    prioridade: prioridade,
    descricao: descricao,
    status: 'Aberto',
    dataAbertura: formatarDataAtual()
  };

  listaAtual.unshift(novoChamado);
  salvarChamados(listaAtual);

  this.reset();
  atualizarTela();
});
