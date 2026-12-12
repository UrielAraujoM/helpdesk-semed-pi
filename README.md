# Sistema de Gestão de Chamados de TI — SEMED Maceió

Projeto Integrador do Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas (EAD) — Centro Universitário Mario Pontes Jucá (UMJ).

## Sobre o Projeto
Aplicação web desenvolvida para apoiar o controle e o acompanhamento de solicitações de suporte técnico e manutenção de infraestrutura de TI das unidades escolares e setores administrativos da Secretaria Municipal de Educação de Maceió (SEMED).

## Funcionalidades Principais
- Abertura de chamados com geração automática de protocolo (`SEMED-2026-XXX`);
- Classificação por categoria (Rede/Internet, Computadores, Impressoras, Sistemas/E-mail, CFTV/Telefonia) e nível de prioridade;
- Painel com indicadores em tempo real (Total, Abertos, Em Atendimento e Concluídos);
- Busca dinâmica por unidade escolar, protocolo ou solicitante e filtro por status;
- Atualização de status do atendimento e exportação de relatório em formato CSV;
- Persistência local dos registros no navegador via `localStorage`.

## Tecnologias Utilizadas
- HTML5
- CSS3 (Grid e Flexbox responsivo)
- JavaScript (ES6+)
- Web Storage API (`localStorage`)

## Como Executar
1. Faça o download ou clone este repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador web moderno (Chrome, Edge, Firefox) ou utilize a extensão *Live Server* no VS Code.

## Integrantes do Grupo
- **Uriel de Araújo** — Estruturação HTML, modelagem de dados e persistência (`index.html`, `dados.js`)
- **Fábio Francioly** — Lógica de cadastro, validações e geração de protocolos (`cadastro.js`)
- **Jordan Gomes** — Estilização responsiva, painel de indicadores, filtros e exportação CSV (`style.css`, `painel.js`)
