# OdontoLearn

**Inteligência artificial em radiologia odontológica** é uma proposta de curso de extensão de 20 horas, com oito encontros de duas horas e oito atividades orientadas de 30 minutos. A turma aprende a preparar dados, comunicar critérios, treinar um modelo simples e discutir seus erros. Não é necessário saber programar.

[Baixar o curso em um HTML](https://github.com/bbvizzotto-run/OdontoLearn/raw/refs/heads/main/index.html) · [Baixar o repositório em ZIP](https://github.com/bbvizzotto-run/OdontoLearn/archive/refs/heads/main.zip) · [Ler a proposta](projeto/Projeto_Extensao_IA_Radiologia.pdf) · [Guia de aplicação](roteiros/Guia_de_aplicacao.md)

Abra o arquivo **index.html** no navegador. Se optar pelo ZIP, extraia os arquivos primeiro. O catálogo e as oito aulas funcionam sem servidor e sem conexão. A consulta às publicações externas requer internet. A visualização de código do GitHub não executa o HTML.

## Percurso

| Aula avulsa | Laboratório | Mediação |
|---|---|---|
| [01. Do raciocínio clínico à IA](aulas/aula-01.html) | Regra explícita, caixa e máscara | [Roteiro 01](roteiros/aula-01.md) |
| [02. Conjunto de dados](aulas/aula-02.html) | Vazamento por pessoa e viés do sensor | [Roteiro 02](roteiros/aula-02.md) |
| [03. Tratamento de imagem](aulas/aula-03.html) | Janela, resolução, JPEG e contraste local | [Roteiro 03](roteiros/aula-03.md) |
| [04. Referência e anotação](aulas/aula-04.html) | Seis leituras independentes e divergências | [Roteiro 04](roteiros/aula-04.md) |
| [05. Aprendizado de máquina](aulas/aula-05.html) | Treino, validação e teste reservado | [Roteiro 05](roteiros/aula-05.md) |
| [06. Redes e contornos](aulas/aula-06.html) | Filtro 3 × 3, máscaras e Dice | [Roteiro 06](roteiros/aula-06.md) |
| [07. Métricas e limiar](aulas/aula-07.html) | Matriz de confusão em dois aparelhos fictícios | [Roteiro 07](roteiros/aula-07.md) |
| [08. Protocolo entre equipes](aulas/aula-08.html) | Ficha de trabalho exportável e revisão cruzada | [Roteiro 08](roteiros/aula-08.md) |

Cada aula tem três capítulos, um laboratório, duas questões com feedback, uma tarefa, um roteiro de leitura e fontes comentadas por assunto. Os roteiros distribuem o tempo entre leitura, prática e discussão. O material foi inspirado na organização do [VideoLab](https://github.com/bbvizzotto-run/VideoLab). A experiência do OpenDDR motiva a primeira aula, que usa uma simulação independente.

## Uso no Moodle e em sala

Adicione o HTML da semana como recurso Arquivo. Se o ambiente bloquear scripts na visualização, disponibilize o arquivo para download e abertura no navegador. Para uma entrega, use uma tarefa institucional separada. Os roteiros e respostas estão disponíveis para autoestudo. Os questionários têm finalidade formativa.

Em uma hospedagem estática, os endereços relativos abaixo abrem diferentes partes do curso.

- `index.html#/aula/3` abre a aula de imagem.
- `index.html#/aula/3/2` abre o segundo capítulo.
- `index.html#/lab/3` abre a bancada de imagem.
- `index.html#/pratica/3` abre as questões e a entrega.
- `index.html#/roteiro/3` abre o roteiro para leitura, impressão ou download.

Os experimentos reiniciam ao trocar de aba. Use **Baixar registro do laboratório** antes de sair. As anotações de atividade e o progresso dependem do armazenamento local do navegador, que pode variar entre arquivos e dispositivos. Não há sincronização, controle institucional de frequência ou transmissão automática de respostas.

## Proposta institucional em discussão

A oferta proposta entre UNIPAMPA e UFRGS depende de aprovação, aceite dos envolvidos e formalização. Datas, vagas, equipe e critérios pedagógicos são sugestões. Os nomes indicam participação proposta ou crédito pelo trabalho anterior. Este repositório não abre inscrições nem emite certificados.

- [Projeto em Word](projeto/Projeto_Extensao_IA_Radiologia.docx) e [versão em PDF](projeto/Projeto_Extensao_IA_Radiologia.pdf)
- [Critérios de avaliação em Word](projeto/Anexo_Avaliacao_IA_Radiologia.docx) e [versão em PDF](projeto/Anexo_Avaliacao_IA_Radiologia.pdf)
- [PROEC da UNIPAMPA](https://sites.unipampa.edu.br/proec/documentos-e-fluxos/) e [resoluções vigentes do CEPE da UFRGS](https://www.ufrgs.br/cepe/resolucoes-normativas-vigentes/)

**Só use exemplos sintéticos.** Não insira dados pessoais, radiografias clínicas ou informações de pacientes nas fichas, em issues ou em commits. O laboratório não processa exames reais nem oferece suporte a decisões assistenciais.

## Manutenção

Edite os textos em `ferramentas/aulas.txt` e `ferramentas/oficinas.txt`, separados por linhas com dois sinais de porcentagem. Preserve uma linha por campo. A ordem dos campos da aula é título, pergunta, laboratório, abertura, três blocos com título e dois parágrafos, instrução, entrega, duas questões, três falas e chaves bibliográficas. Cada oficina acrescenta situação, dinâmica, responsabilidades e resultado esperado. Use somente conteúdo autoral confiável, pois o gerador incorpora as seções ao HTML.

A interface está em `ferramentas/modelo.html`, os simuladores em `ferramentas/labs.js` e os links em `ferramentas/gerar.py`. Execute `python3 ferramentas/gerar.py` para reconstruir o catálogo, as aulas e os roteiros com a biblioteca padrão do Python 3.10 ou posterior.

Para testar, use Python com Playwright e Chromium instalado. Defina `CHROMIUM_PATH` se necessário e execute `python3 ferramentas/testar.py`. O teste usa exemplos locais sem rede, confere as interações e as exportações e gera capturas locais de revisão.

[Licença MIT](LICENSE). As publicações externas permanecem sob as respectivas condições de uso.
