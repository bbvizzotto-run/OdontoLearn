# Aula 08 — Protocolo entre Odontologia e Computação

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Distribuam a ficha sem explicá-la. A pessoa que escreveu precisa resistir à tentação de completar a instrução em voz alta. Anotem a primeira pergunta que o grupo leitor fizer.

Uma equipe escreve “retirar imagens ruins”. Outra elimina todas as imagens difíceis. Ao avaliar o resultado, o grupo percebe que os casos mais importantes desapareceram. A última oficina transforma decisões vagas em instruções verificáveis.

Outra equipe consegue repetir a sua decisão?

Ao final, a equipe deverá entregar um protocolo que outra dupla consiga executar, explicar como medir o efeito da assistência sobre leitores e justificar quando interromper um piloto.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

O pacote mínimo para trabalhar juntos

Comece por uma ficha de tarefa com usuário, decisão apoiada, unidade, exclusões e condição de interrupção. Adicione um dicionário de dados com nome do campo, tipo, valores permitidos e significado da ausência. Junte exemplos de fronteira, uma tabela de erros e um registro de versões. O pacote didático usa apenas identificadores fictícios.

Uma boa pergunta para a Radiologia é “em que situação duas respostas diferentes seriam justificáveis?”. Uma boa pergunta para a Computação é “mostre em qual transformação a região deixou de aparecer”. Um arquivo de exemplo com o resultado esperado costuma esclarecer o que uma reunião deixou implícito.

Do pedido informal à especificação

Recebemos a mensagem “vocês conseguem identificar casos difíceis?”. Antes de falar em arquitetura, peça ao solicitante que mostre duas decisões distintas que tomaria se recebesse a resposta. Se a resposta é “abrir o original antes de aceitar o recorte”, a tarefa pode ser detectar insuficiência de campo. Se é “estimar contato anatômico”, a referência muda. A primeira pergunta produz o exercício de integração abaixo.

Elemento · Exemplo preenchido para a oficina

Usuário e momento · Leitor que confere o recorte antes da anotação

Unidade · Um lado de uma panorâmica sintética

Entrada disponível · Recorte e orientação informada, sem acesso ao rótulo

Saída · Revisar campo ou prosseguir à leitura humana

Referência · Dois avaliadores aplicam a regra e registram divergências

Falha prioritária · Liberar um recorte que omite o trecho de interesse

Interrupção · Suspender o lote se a lateralidade se perder na conversão

Quem responde por cada decisão?

A Radiologia descreve o trecho indispensável e fornece um exemplo de fronteira. A Computação reproduz a transformação e entrega coordenadas antes e depois. A equipe de avaliação define amostragem e desfechos antes de ver os resultados. A coordenação identifica responsáveis pelo acesso e pela comunicação de incidentes. O estudante que recebe o pacote verifica se consegue repetir o exemplo sem instruções verbais. (OMS, 2021) (Tejani et al., 2024)

Um registro mínimo pode ter grupo_id como texto fictício estável, lado com valores D ou E, campo com valores completo, incompleto ou indeterminado, motivo exigido nos dois últimos estados e versao como identificador do manual. Uma célula vazia dispara uma pendência. Já o valor indeterminado preserva uma observação feita por alguém.

Teste de reprodução cruzada

O grupo A entrega a versão 1 ao grupo B. Sem conversar, B aplica as regras aos seis casos da aula 4. A compara as respostas, separando divergência de interpretação, falha técnica e informação ausente. Os grupos discutem apenas depois dessa etapa. Um terceiro leitor pode arbitrar uma dúvida de interpretação quando houver evidência suficiente.

Registre uma decisão completa. “S03 foi classificado como ausente na v1. O recorte não continha a região necessária. Na v2 registramos não avaliável e pedimos revisão do recorte. A Computação localizará derivados afetados. A Radiologia verificará a nova versão.” A alteração fica associada aos exemplos que precisam ser revistos.

Faça uma revisão que deixe rastros

Imagine a sequência de mensagens abaixo. Cada resposta precisa permitir uma ação verificável da outra área. Use uma planilha ou arquivo de texto versionado para as decisões e uma reunião curta para os desacordos que exigem interpretação.

Autoria · Registro de exemplo

Radiologia · S03 termina antes do marco inferior. Solicito revisão da origem.

Computação · Reproduzi a perda ao reduzir o campo. A regra de recorte v1 atingiu S03 e S06.

Radiologia · O derivado v2 de S03 inclui o marco. S06 ainda é indeterminado por baixa visibilidade.

Coordenação · Manter os dois derivados e repetir a revisão independente no lote afetado.

[Aguarde as hipóteses da turma] Por que conservar a versão anterior se sabemos que houve um erro?

[Após a tentativa] Ela permite localizar quais resultados dependiam daquela transformação e reproduzir o defeito. No exercício, mantenha os artefatos fictícios. Em serviço, retenção e descarte de dados precisam seguir as regras aplicáveis e a autorização institucional.

Separe colaboração científica de transferência de dados

O primeiro intercâmbio pode conter pergunta, dicionário, exemplos inventados, critérios, código de avaliação e resultados esperados para esses exemplos. Em uma segunda etapa, cada instituição pode executar uma avaliação local se estiver autorizada. Antes de trocar resultados, revise se combinações raras ou tabelas pequenas permitem identificação. A retirada de nomes não basta para garantir anonimização. Dados de saúde são sensíveis na LGPD. (Brasil, Lei 13.709/2018)

A ficha da oficina não é um termo de compartilhamento. Para qualquer proposta com dados reais, encaminhe finalidade, base legal aplicável, responsabilidades, minimização, ambiente de acesso, retenção e avaliação ética pertinente às instâncias competentes. O GitHub do curso recebe somente material didático público. (Brasil, Lei 13.709/2018) (OMS, 2021)

Que evidência ainda falta?

Um resultado em dados retrospectivos não mostra como o sistema afeta o trabalho de pessoas. Antes de propor avaliação em serviço, explicite riscos, revisão humana, possibilidade de discordar, registro de incidentes e critérios de suspensão. O DECIDE-AI ajuda a organizar perguntas sobre fatores humanos e utilidade em avaliação clínica inicial.

Esta oficina termina com uma proposta de trabalho. Qualquer etapa com pacientes, dados de saúde ou uso assistencial exige análise e autorizações próprias. Compartilhe no repositório aberto somente conteúdo fictício e autorizado. A troca de registros do serviço deve ocorrer em ambiente institucional apropriado, com acesso definido pelos responsáveis.

Três perguntas para três tipos de relato

A CLAIM ajuda a reconstruir um experimento de IA em imagem. A STARD-AI orienta o relato de um estudo de acurácia diagnóstica com IA, incluindo o teste em avaliação e a referência. A DECIDE-AI orienta a descrição de avaliações clínicas iniciais de sistemas de apoio à decisão em uso real, incluindo interação humana e segurança. Nenhuma lista de relato constitui autorização para uso clínico. (Tejani et al., 2024) (Sounderajah et al., 2025) (Vasey et al., 2022)

A sugestão corrigiu ou induziu um erro?

Retome o ensaio de Mertens da aula 1. O interesse em decisões de tratamento, além da detecção, motiva esta simulação independente. Considere cem decisões pareadas sobre casos fictícios com referência disponível. Separe as decisões inicialmente certas que passaram a erradas daquelas que fizeram o caminho inverso. (Mertens et al., 2021)

[Demonstração] Mantenham o total de acertos finais em 85. Comparem vinte correções e cinco erros novos com quinze correções e nenhum erro novo. Peçam o registro dos casos que pioraram.

[Aguarde as hipóteses da turma] Uma melhora líquida de quinze decisões em cem basta para prosseguir?

[Após a tentativa] Ela pode combinar vinte correções com cinco erros novos. Inspecione a gravidade e a distribuição desses cinco, o tempo de leitura e as decisões que ficaram sem resposta. Uma falha sistemática em um grupo pode justificar interromper o piloto apesar da média.

Como desenhar a próxima investigação

Comparar uma leitura antes e outra logo depois da sugestão mistura efeito da IA, memória e segunda oportunidade. Para avaliar assistência, proponha casos e leitores distribuídos de modo balanceado entre condições, ordem sorteada e controle de memória quando houver repetição. Fixe o desfecho primário e planeje uma análise que considere a dependência entre leituras do mesmo caso e do mesmo profissional. Registre experiência prévia, treinamento, sugestões rejeitadas e tempo. (Vasey et al., 2022) (Yerebairapura Math et al., 2025)

No exercício de monitoramento, o sensor muda na semana três. A fração de registros sem lateralidade passa de zero em cem para oito em cem. Aplique a regra de interrupção da ficha, identifique o último lote íntegro, encaminhe a revisão humana e documente transformação, versão e responsável. Para retomar, a equipe deve reproduzir a correção em exemplos conhecidos e numa série separada, com decisão registrada.

## 55–85 min · Laboratório

Preencha a ficha com uma situação fictícia ou carregue o exemplo S03. Exporte a versão 1, peça uma leitura independente e gere a segunda versão com a justificativa.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Voltem ao caso S03. Quem pode dizer se o contexto basta? Quem pode localizar o arquivo de origem? Quem tem autoridade para interromper uma etapa se a resposta não for confiável?

Preencham uma primeira versão sem consultar o exemplo. Exportem a ficha e enviem pelo canal institucional para a dupla revisora. Ela aplica a regra a S03 e S04 e devolve as dúvidas. Só então comparem com o exemplo, preservem a primeira versão e escrevam a segunda.

## 85–110 min · Discussão e avaliação

O serviço devolve a ficha dizendo que “revisar a imagem” não explica o que fazer. Transforme a frase em uma ação verificável. Quem recupera a versão de origem? Quem confirma que o contexto agora é suficiente? O que o sistema deve devolver se a falha persistir?

O serviço avalia se a ficha ajuda no trabalho. A equipe de desenvolvimento demonstra uma correção reproduzível. Quem coordena registra os responsáveis e o prazo de revisão. Cada participante apresenta individualmente uma limitação que ainda exige evidência.

Apresentem a ficha v2 em quatro minutos. Outra dupla deve reproduzir S03, identificar uma inferência ainda proibida pelos dados e dizer quem interrompe o piloto. Entreguem também o registro da alteração, a análise das transições e uma pergunta ainda aberta à equipe parceira.

[Resultado esperado da oficina] Uma entrega aceitável separa dado ausente de resposta negativa, registra a mudança da regra, nomeia papéis e estabelece uma condição de interrupção. Não há uma ficha única. Um bom teste é obter de outro grupo a mesma decisão para um caso que não aparece entre os exemplos do manual.

[Faça a votação antes de comentar cada resposta.]

1. A equipe técnica alterou o recorte de todas as imagens. Qual ação preserva a rastreabilidade?

Sobrescrever a pasta original / Versionar o recorte e rever as anotações afetadas / Apagar os casos discordantes

[Gabarito] Versionar o recorte e rever as anotações afetadas. A geometria pode mudar o contexto e a validade das anotações. Guarde a origem e a revisão.

2. O que demonstra melhor que uma regra ficou compreensível?

Outra equipe a aplicou a exemplos novos e justificou a decisão / A ficha ficou maior / Todos usaram o mesmo programa

[Gabarito] Outra equipe a aplicou a exemplos novos e justificou a decisão. A reprodução independente testa a comunicação em condições mais próximas do trabalho conjunto.

3. Qual documento orienta o relato de uma avaliação clínica inicial do apoio em uso real?

DECIDE-AI / Manual de exportação JPEG / Tabela de classes

[Gabarito] DECIDE-AI. DECIDE-AI trata também da interação humana e da segurança nessa etapa.

4. Houve vinte correções e cinco novos erros em cem pares. Qual é a variação líquida de acertos?

25 pontos percentuais / 15 pontos percentuais / 20 pontos percentuais

[Gabarito] 15 pontos percentuais. A diferença é vinte menos cinco em cem. Os cinco erros induzidos ainda exigem análise.

5. Após a conversão, oito registros perderam a lateralidade. O protocolo exige interrupção. Como agir?

Preencher o lado mais frequente / Excluir as linhas e prosseguir / Suspender o lote, investigar e testar a correção

[Gabarito] Suspender o lote, investigar e testar a correção. A equipe precisa rastrear derivados afetados e documentar a retomada.

## 110–120 min · Fechamento

Para encerrar, peço que cada pessoa diga uma decisão que antes deixaria para a outra equipe e que agora quer discutir em conjunto. Registrem o próximo responsável e o que ainda está em aberto.

[Oriente a entrega de 30 minutos.]

Entregue as duas versões e indique qual dúvida foi resolvida. Individualmente, descreva um risco residual e qual evidência faria você rever a decisão. Não inclua dados de pacientes.

## Referências comentadas

Tejani et al., 2024 · Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update. Radiology: Artificial Intelligence 6, e240300. https://doi.org/10.1148/ryai.240300 — Itens 10–13 para preparo, 14–18 para referência, 19–21 para partições e 32–35 para testes e fluxo amostral.

OMS, 2021 · Ethics and governance of artificial intelligence for health. World Health Organization, ISBN 9789240029200. https://www.who.int/publications/i/item/9789240029200 — Discuta autonomia, transparência e responsabilidade pela decisão.

Brasil, Lei 13.709/2018 · Lei Geral de Proteção de Dados Pessoais. Texto compilado, arts. 5º, 6º, 11 e 46. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm — Distinga dado de saúde, finalidade, necessidade, hipótese legal e segurança.

Vasey et al., 2022 · Reporting guideline for the early stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. BMJ 377, e070904. https://doi.org/10.1136/bmj-2022-070904 — Quais aspectos da interação humana, utilidade e segurança precisam ser observados?

Sounderajah et al., 2025 · The STARD-AI reporting guideline for diagnostic accuracy studies using artificial intelligence. Nature Medicine 31, 3283–3289. https://doi.org/10.1038/s41591-025-03953-8 — Orientação de relato para estudos de acurácia diagnóstica.

Mertens et al., 2021 · Artificial intelligence for caries detection: Randomized trial. Journal of Dentistry 115, 103849. https://doi.org/10.1016/j.jdent.2021.103849 — Leia em conjunto os resultados de detecção e as decisões terapêuticas.

Yerebairapura Math et al., 2025 · Augmented intelligence in oral and maxillofacial radiology: a systematic review. Oral Surgery, Oral Medicine, Oral Pathology and Oral Radiology 140, 237–250. https://doi.org/10.1016/j.oooo.2025.03.015 — Confronte os resultados de leitura assistida em diferentes tarefas.

