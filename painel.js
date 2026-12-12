function atualizarIndicadores(lista) {
  document.getElementById('total-chamados').textContent = lista.length;
  document.getElementById('total-abertos').textContent = lista.filter(c => c.status === 'Aberto').length;
  document.getElementById('total-andamento').textContent = lista.filter(c => c.status === 'Em Atendimento').length;
  document.getElementById('total-concluidos').textContent = lista.filter(c => c.status === 'Concluído').length;
}

function alterarStatus(id, novoStatus) {
  const lista = carregarChamados();
  const chamado = lista.find(item => item.id === id);
  if (chamado) {
    chamado.status = novoStatus;
    salvarChamados(lista);
    atualizarTela();
  }
}

function removerChamado(id) {
  if (!confirm('Deseja realmente excluir este registro?')) return;
  const lista = carregarChamados().filter(item => item.id !== id);
  salvarChamados(lista);
  atualizarTela();
}

function atualizarTela() {
  const listaCompleta = carregarChamados();
  atualizarIndicadores(listaCompleta);

  const termoBusca = document.getElementById('busca-texto').value.toLowerCase();
  const statusFiltro = document.getElementById('filtro-status').value;

  const filtrados = listaCompleta.filter(item => {
    const bateStatus = statusFiltro === 'Todos' || item.status === statusFiltro;
    const bateTexto =
      item.unidade.toLowerCase().includes(termoBusca) ||
      item.protocolo.toLowerCase().includes(termoBusca) ||
      item.descricao.toLowerCase().includes(termoBusca) ||
      item.solicitante.toLowerCase().includes(termoBusca);
    return bateStatus && bateTexto;
  });

  const container = document.getElementById('lista-chamados');
  container.innerHTML = '';

  if (filtrados.length === 0) {
    container.innerHTML = '<p style="color:#64748b; font-size:0.9rem;">Nenhum chamado encontrado.</p>';
    return;
  }

  filtrados.forEach(chamado => {
    const classeBadge = chamado.status.replace(' ', '-');
    const card = document.createElement('div');
    card.className = 'chamado-card';

    card.innerHTML = `
      <div class="chamado-topo">
        <span class="protocolo">${chamado.protocolo} • ${chamado.categoria}</span>
        <span class="badge ${classeBadge}">${chamado.status}</span>
      </div>
      <div class="chamado-titulo">${chamado.unidade}</div>
      <div class="chamado-meta">Solicitante: ${chamado.solicitante} | Prioridade: <strong>${chamado.prioridade}</strong> | Abertura: ${chamado.dataAbertura}</div>
      <div class="chamado-desc">${chamado.descricao}</div>
      <div class="chamado-rodape">
        <div>
          <label style="display:inline; font-size:0.8rem;">Status: </label>
          <select onchange="alterarStatus(${chamado.id}, this.value)">
            <option value="Aberto" ${chamado.status === 'Aberto' ? 'selected' : ''}>Aberto</option>
            <option value="Em Atendimento" ${chamado.status === 'Em Atendimento' ? 'selected' : ''}>Em Atendimento</option>
            <option value="Concluído" ${chamado.status === 'Concluído' ? 'selected' : ''}>Concluído</option>
          </select>
        </div>
        <button class="btn-excluir" onclick="removerChamado(${chamado.id})">Excluir</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function exportarCSV() {
  const lista = carregarChamados();
  let csv = 'Protocolo;Unidade;Solicitante;Categoria;Prioridade;Status;Data Abertura;Descricao\n';

  lista.forEach(c => {
    const descLimpa = c.descricao.replace(/;/g, ',').replace(/\n/g, ' ');
    csv += `${c.protocolo};${c.unidade};${c.solicitante};${c.categoria};${c.prioridade};${c.status};${c.dataAbertura};${descLimpa}\n`;
  });

  const blob = new Blob(["\uFEFF" + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'relatorio_chamados_semed.csv';
  link.click();
}

document.getElementById('busca-texto').addEventListener('input', atualizarTela);
document.getElementById('filtro-status').addEventListener('change', atualizarTela);
document.getElementById('btn-exportar').addEventListener('click', exportarCSV);

atualizarTela();
