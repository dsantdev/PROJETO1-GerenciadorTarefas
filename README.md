TaskIn — Gerenciador de Tarefas

Aplicação web desenvolvida para organizar tarefas pessoais por data, categoria e prioridade. O TaskIn permite cadastrar, visualizar, editar, concluir, pesquisar e filtrar tarefas em uma interface intuitiva, com organização em formato de agenda semanal.

O projeto foi desenvolvido como atividade prática do curso de Desenvolvimento Front-end, com o objetivo de aplicar conhecimentos de HTML, CSS e JavaScript na construção de uma aplicação funcional e interativa.

Funcionalidades:

- Cadastro de tarefas: registro de tarefas com descrição, categoria, prioridade e data de conclusão.

- Edição de tarefas: possibilidade de alterar as informações de uma tarefa já cadastrada.

- Conclusão de tarefas: opção para marcar tarefas como concluídas ou desfazer a conclusão.

- Exclusão de tarefas: remoção individual com confirmação.

- Exclusão em massa: opção para excluir todas as tarefas concluídas.

- Organização por data: tarefas agrupadas por dia e ordenadas por data de conclusão e prioridade.

- Categorias: classificação das tarefas em Estudos, Trabalho, Casa e Pessoal, com identificação visual.

- Níveis de prioridade: classificação em Baixa, Média e Alta.

- Filtros: visualização por situação e categoria.

- Pesquisa: busca de tarefas pelo texto da descrição.

- Indicadores: acompanhamento automático do total de tarefas, tarefas pendentes e concluídas.

- Identificação de prazos: indicação visual de tarefas com prazo para hoje ou atrasado.

- Validação de formulário: mensagens de orientação para o preenchimento correto dos campos.

- Armazenamento local: os dados são salvos no navegador por meio do localStorage, permanecendo disponíveis após atualizar ou fechar a página.

- Interface responsiva: adaptação do layout para diferentes tamanhos de tela.

Tecnologias utilizadas:

- HTML5 — estruturação do conteúdo.

- CSS3 — estilização, layout, cores e responsividade.

- JavaScript — lógica da aplicação, manipulação do DOM, eventos, arrays, funções, filtros e ordenação.

- localStorage — armazenamento dos dados no navegador.

- Lucide Icons — biblioteca de ícones utilizada na interface.

Organização do projeto:

gerenciador-tarefas/
│
├── index.html
├── README.md
│
├── styles/
│   └── style.css
│
└── javascript/
    └── script.js

Como funciona:

As tarefas são armazenadas em um array no JavaScript. Quando uma tarefa é cadastrada, editada, concluída ou excluída, os dados são atualizados e salvos no localStorage, utilizando JSON para converter as informações em texto.

Ao abrir a aplicação, o JavaScript recupera os dados armazenados e atualiza a interface.

Os filtros e a pesquisa modificam apenas as tarefas exibidas, sem alterar os dados originais. A organização da agenda considera a data de conclusão e a prioridade de cada tarefa.

Uma tarefa é identificada como atrasada quando permanece pendente e possui uma data de conclusão anterior à data atual.

Como executar:

Baixe ou clone este repositório.

Abra a pasta do projeto no Visual Studio Code ou em outro editor.

Abra o arquivo index.html em um navegador.

Não é necessário instalar dependências ou configurar um servidor para executar a aplicação. A conexão com a internet é necessária para carregar os recursos externos de fonte e ícones.

Autora:

Daniele Sant'Anna Vaz

Projeto desenvolvido durante o curso de Desenvolvimento Front-end.