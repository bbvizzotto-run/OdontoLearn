# Aula 01 — Do raciocínio clínico à IA

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Abram a aula sem olhar as opções. Imaginem que eu acabei de pedir para vocês avaliarem uma panorâmica. Qual pergunta cada um achou que precisava responder? Vou anotar três verbos e pedir que alguém desenhe a saída esperada.

Uma panorâmica mostra a projeção das raízes de um terceiro molar inferior atravessando o trajeto aparente do canal mandibular. Um colega pede que a IA “avalie o risco”. Qual seria o primeiro dado a pedir antes de escolher um algoritmo?

Quem escolhe o que a máquina deve responder?

Ao terminar, você deverá conseguir escrever uma pergunta que possa ser testada, separar a entrada da referência e explicar por que um ganho na detecção pode mudar condutas de maneiras indesejadas.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

O que significa aprender?

Inteligência artificial é um campo amplo que inclui sistemas baseados em conhecimento e métodos que aprendem padrões. Em uma regra explícita, alguém escreve a condição e a consequência. Em aprendizado de máquina, ou machine learning, uma família de funções é escolhida e parâmetros são ajustados a partir de exemplos. Aprendizado profundo é uma parte desse campo que usa redes com várias camadas para aprender representações.

Se a equipe fixa que todo recorte incompleto deve voltar para revisão, escreveu uma regra. Se mostra exemplos de recortes aceitáveis e inadequados para que um algoritmo aprenda a distingui-los, realizou aprendizado supervisionado. O exemplo acompanhado de uma resposta é chamado de exemplo rotulado. A decisão sobre o que conta como aceitável continua nas mãos de quem definiu a tarefa.

Quatro interpretações para a mesma solicitação

Desenhe o trajeto aparente do canal em uma transparência e as raízes em outra. Faça os traços se cruzarem na projeção. Agora afaste as duas folhas na direção do olhar. A impressão de cruzamento pode permanecer igual enquanto a distância entre os desenhos aumenta. Essa ambiguidade geométrica acompanha o primeiro pedido recebido pela equipe.

O que se quer prever · Referência possível em um estudo · Quem precisa contribuir

Sobreposição projetada · Leitura padronizada da panorâmica · Radiologistas que definem o critério visual

Contato segundo a tomografia · Interpretação independente da tomografia computadorizada de feixe cônico (TCFC) · Leitores que definem o critério nos cortes

Exposição do nervo na cirurgia · Observação registrada durante o procedimento · Equipe cirúrgica

Alteração neurossensorial posterior · Avaliação definida no protocolo de seguimento · Equipe clínica e paciente

O primeiro alvo descreve uma aparência. Os demais exigem informações de outra modalidade ou de outro momento. Uma revisão de 2026 sobre terceiros molares separou os desfechos de contato tomográfico, exposição e lesão neurossensorial pós-operatória. Usaremos essa distinção para planejar a coleta. O exercício não indica exames ou procedimentos. (Othman e Alolayan, 2026)

De um pedido vago a uma linha de dados

Considere o registro fictício M17, lado direito. A região está completa, dois leitores observam sobreposição na panorâmica e não há referência de contato na TCFC. Para uma tarefa de sobreposição, o caso pode compor a classe positiva. Para a pergunta sobre contato, o rótulo está ausente. Para a pergunta pós-operatória, sequer sabemos se houve cirurgia. A linha é a mesma, mas sua elegibilidade depende da pergunta.

[Aguarde as hipóteses da turma] Um modelo apresenta um escore de 0,80 para M17. Podemos dizer que o paciente tem 80% de risco de alteração neurossensorial?

[Após a tentativa] Primeiro descubra qual evento foi usado para treinar o modelo. Se for sobreposição, o escore se refere a outro evento. Mesmo para o evento correto, seriam necessários dados independentes de calibração. Compare a frequência observada em casos com escore semelhante e sua incerteza. Retomaremos isso na aula 7. (Van Calster et al., 2019)

Uma conta que explica por que um sinal forte pode enganar

Imagine 1.000 fichas fictícias. A hipótese H vale para 100 delas. O descritor D aparece em 80 dessas 100 e também em 180 das outras 900. Quando um leitor marca D, quantas fichas ainda podem explicar o que ele viu? São 260. Dessas, 80 têm H. A probabilidade de observar o descritor em quem tem H é 80%, mas a probabilidade de H entre quem tem o descritor é só 80/260, ou 30,8%.

Fichas sintéticas · D presente · D ausente · Total

Com H · 80 · 20 · 100

Sem H · 180 · 720 · 900

Total · 260 · 740 · 1.000

P(H dado D) = 80 ÷ (80 + 180) = 30,8%

A informação sobre a frequência inicial de H é chamada de probabilidade a priori. Depois de observar D, obtemos a posterior. Se o ambulatório de origem concentra casos encaminhados por suspeita, o ponto de partida pode mudar. Use o simulador para testar essa ideia mantendo fixas as duas taxas do descritor. Os parâmetros foram inventados para a aula. Não representam um serviço ou uma estimativa clínica.

[Demonstração] Parta de 10% e pergunte quantas das fichas com D têm H. Passe para 50%. Destaquem o que permaneceu constante e por que a resposta mudou de 30,8% para 80%.

[Aguarde as hipóteses da turma] Um segundo descritor é apenas outra forma de escrever o primeiro. Podemos contar as duas evidências como se fossem independentes?

[Após a tentativa] Não. Se “limite definido” e “contorno bem delimitado” registram a mesma observação, multiplicar duas contribuições independentes dá peso duplicado ao sinal. Peça definições, exemplos de discordância e verifique a dependência antes de combinar os campos.

Uma imagem, três perguntas

A classificação responde por uma unidade, por exemplo, se a região é avaliável. A detecção indica onde estão os objetos, frequentemente por retângulos. A segmentação atribui uma categoria a cada pixel para representar a extensão de uma estrutura. Uma caixa pode conter muito fundo. Uma máscara pode delimitar o canal e ainda assim não responder se o exame é suficiente para determinada finalidade.

Um programa pode devolver um recorte marcado, uma classificação de visibilidade ou um escore de risco. Para testar cada saída, o especialista precisa decidir a unidade que será avaliada e de onde virá a resposta de referência. Peça ao colega um exemplo em que o dente esteja bem localizado e a relação com o canal ainda seja impossível de avaliar.

Da imagem ao par que ensina o modelo

Suponha que uma região tenha 200 linhas por 300 colunas. Há 60 mil valores de intensidade em um canal. A anotação pode ser um único código por região ou outros 60 mil valores se quisermos um contorno. Os dois pedidos consomem tempos diferentes de anotação e precisam de critérios diferentes para decidir se uma resposta foi boa.

Pergunta da equipe · O que registrar · Erro a inspecionar

O recorte basta para leitura? · Uma classe por recorte e o motivo da recusa · Aceitar uma região incompleta

Onde está cada molar? · Uma caixa por objeto e a identidade do lado · Omitir um dente ou marcar o mesmo duas vezes

Que parte corresponde ao canal? · Uma máscara com uma regra para a borda · Interromper o trajeto em um trecho importante

Qual a relação com o canal segundo outra modalidade? · Uma classe por dente, vinculada à referência definida · Confundir projeção com a relação avaliada em volume

Em um estudo supervisionado, chamamos a entrada de X e a resposta definida pela equipe de Y. A previsão do modelo é uma estimativa de Y. Durante o treino, um algoritmo usa a diferença entre estimativa e referência para ajustar parâmetros. Na inferência, ele recebe X e produz uma estimativa com os parâmetros já escolhidos. Uma informação disponível só depois da decisão pode servir para estabelecer Y, mas não pode ser exigida como entrada se estiver ausente na situação pretendida. (Lee et al., 2022) (Tejani et al., 2024)

Como avaliar um sinal antes de treinar uma rede?

Othman e Alolayan reuniram 37 estudos sobre sinais panorâmicos e terceiros molares. Dez forneceram tabelas de dois por dois para a análise quantitativa. Nove avaliaram lesão neurossensorial pós-operatória e um avaliou exposição intraoperatória. A contagem de trabalhos localizados não é o denominador de cada estimativa. (Othman e Alolayan, 2026)

Para o desvio do canal, a revisão relatou sensibilidade de 0,27 e especificidade de 0,95. A sensibilidade pergunta em quantos casos com o desfecho o sinal aparece. A especificidade pergunta em quantos sem o desfecho o sinal está ausente. A revisão encontrou heterogeneidade substancial e problemas nas referências de vários estudos. Esses números descrevem um sinal radiográfico, não o desempenho de uma rede treinada. (Othman e Alolayan, 2026)

Imagine cem casos com o desfecho e outros cem sem ele. Aplicando as taxas apenas para exercitar os denominadores, teríamos 27 sinais presentes no primeiro grupo e cinco no segundo. Se procurássemos exclusivamente esse sinal, 73 dos cem casos com o desfecho ficariam sem marcação. A composição artificial de metade dos casos com o desfecho impede usar 27/32 como probabilidade para um serviço real.

[Aguarde as hipóteses da turma] Uma rede identifica perfeitamente o desvio do canal. Isso garante que identificará todos os casos com o desfecho?

[Após a tentativa] Ela pode reproduzir o sinal com perfeição e continuar sem identificar os desfechos que ocorrem sem esse sinal. Para avaliar a previsão de lesão, guarde a observação pós-operatória como referência e confira a completude do seguimento. Um rótulo extraído da própria panorâmica mede outra tarefa.

Como perguntar ao especialista

Comece com um verbo e uma unidade. “Classificar cada recorte de terceiro molar quanto à possibilidade de avaliar a sobreposição aparente na projeção.” Agora pergunte o que torna a resposta impossível. Se uma borda importante ficou fora do quadro, há motivo para pedir revisão do recorte. A ausência de informação não sustenta uma resposta negativa.

Uma revisão de 16 estudos de leitura assistida encontrou diferenças entre tarefas. Em uma delas, a acurácia aumentou enquanto a sensibilidade diminuiu. Pergunte qual desempenho interessa ao serviço e com quem o sistema será comparado. Guarde essa questão para a aula 7.

Leitura de ensaio • quem mudou de comportamento?

Mertens e colegas fizeram outra pergunta. O que muda quando o mesmo profissional dispõe de ajuda de IA em parte das leituras? Em um ensaio cruzado e aleatorizado por agrupamentos, 22 dentistas avaliaram, cada um, 20 radiografias interproximais selecionadas de um conjunto de 140. Dez leituras por profissional tiveram apoio e dez ocorreram sem ele. Especialistas estabeleceram uma referência por pixel. Os autores analisaram tanto detecção quanto escolhas de tratamento. (Mertens et al., 2021)

Desfecho do ensaio · Sem apoio · Com apoio

Sensibilidade média e IC de 95% · 0,72 (0,64–0,79) · 0,81 (0,74–0,87)

Área média sob a curva ROC e IC de 95% · 0,85 (0,83–0,86) · 0,89 (0,87–0,90)

A sensibilidade subiu nove pontos percentuais. Se imaginarmos 100 lesões de referência e aplicarmos as médias, seriam nove detecções adicionais. Essa tradução aritmética não é uma contagem observada no ensaio. A área sob a curva ROC resume a capacidade de separar positivos de negativos ao variar o limiar. Um valor de 0,89 não significa que 89% dos casos foram corretamente classificados.

O aumento de sensibilidade foi observado em esmalte. Os pesquisadores não demonstraram o mesmo ganho nas categorias de dentina estudadas. Também observaram mais decisões de tratamento invasivo e não invasivo. O estudo não permite contar procedimentos efetivamente realizados ou inferir um benefício de longo prazo. A pergunta para o serviço passa a ser quantas mudanças de decisão foram justificadas e como isso seria verificado. (Mertens et al., 2021)

Como entregar uma pergunta testável à Computação

Uma formulação possível é “em recortes de panorâmicas de adultos já selecionados por um leitor, uma indicação de campo incompleto ajuda o segundo leitor a identificar recortes que precisam ser refeitos?”. Defina como comparação a leitura sem a indicação. Registre o reconhecimento correto dos recortes insuficientes, as devoluções desnecessárias e o tempo de revisão. Se o objetivo mudar para localizar o molar na imagem inteira, inclua os casos em que o localizador falhou.

[Aguarde as hipóteses da turma] Quem deve resolver a divergência quando o sistema rejeita o recorte e o profissional o considera adequado?

[Após a tentativa] Registre primeiro as duas decisões e seus motivos. Um leitor independente pode reaplicar o critério predefinido. A Computação reconstrói o recorte e a versão do modelo. A equipe clínica decide se a informação basta para a pergunta. Casos inconclusivos ficam documentados. A opinião da IA não entra como voto de referência.

## 55–85 min · Laboratório

Altere a visibilidade do canal mantendo o restante fixo. Depois mude a tarefa e explique por que a anotação necessária mudou.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Mostre o efeito de ocultar o canal. Pergunte quem escreveu a condição de revisão. Depois peça que uma dupla defenda por que um retângulo seria insuficiente para medir o contorno.

Uma dupla descreve apenas o que vê no esquema. Outra escolhe a forma da saída sem ouvir o nome da tarefa. Troquem os papéis. Se alguém pedir uma máscara para responder “o campo está completo?”, pergunte se a máscara é o produto necessário ou uma etapa intermediária.

## 85–110 min · Discussão e avaliação

O primeiro grupo quer assinalar sobreposição aparente na panorâmica. O segundo quer estimar contato na tomografia. Entreguem às duas equipes o mesmo recorte fictício e perguntem quais rótulos elas podem produzir agora e quais exigiriam informação adicional.

A Odontologia valida o significado da pergunta e os casos sem resposta. A Computação devolve uma amostra de entrada e saída. As duas áreas aceitam a tarefa quando conseguem apontar uma situação em que a ferramenta precisa se abster.

Divida a turma em dois grupos. Um recebe apenas os resultados da revisão sobre terceiros molares e o outro apenas os de Mertens. Em cinco minutos, cada grupo escreve uma conclusão permitida e uma extrapolação indevida. Troquem os textos, circulem a unidade de análise e identifiquem se o resultado mede um sinal de imagem ou a leitura profissional com apoio.

[Resultado esperado da oficina] A visibilidade depende de o recorte preservar o campo. Deslocar a faixa altera a relação projetada, sem recuperar uma região excluída. Uma caixa não informa os pixels do canal. Para responder à pergunta sobre contato na tomografia seria necessária a referência correspondente.

[Faça a votação antes de comentar cada resposta.]

1. A equipe quer desenhar o trajeto visível do canal, pixel por pixel. Que saída solicitar?

Uma classe por exame / Uma máscara de segmentação / Um retângulo por dente

[Gabarito] Uma máscara de segmentação. Uma máscara dá a posição dos pixels. Uma caixa delimita uma área e uma classe resume uma unidade inteira.

2. Se o algoritmo recebe a regra pronta, o que ele aprendeu com exemplos?

Nenhum parâmetro nessa regra / O diagnóstico de cada imagem / Uma rede neural

[Gabarito] Nenhum parâmetro nessa regra. Executar uma condição programada é diferente de estimar seus parâmetros com dados.

3. O descritor aparece em 80 fichas com H e 180 sem H. Qual é o denominador de P(H dado D)?

100 / 260 / 1.000

[Gabarito] 260. A pergunta restringe a análise às fichas com o descritor. Somam-se os dois grupos da coluna D presente.

4. Que dado permite estudar uma alteração neurossensorial após a cirurgia?

A caixa que localiza o molar / A projeção sobreposta na panorâmica / A avaliação neurossensorial no seguimento definido

[Gabarito] A avaliação neurossensorial no seguimento definido. O desfecho deve ser observado no momento correspondente. A sobreposição descreve apenas a imagem.

5. Qual resultado do ensaio de Mertens justificaria acompanhar o uso no serviço?

Houve mais decisões invasivas além do ganho de sensibilidade / O ensaio demonstrou menos cirurgias no longo prazo / Todas as lesões de dentina passaram a ser detectadas

[Gabarito] Houve mais decisões invasivas além do ganho de sensibilidade. Decisão registrada, procedimento realizado e resultado posterior são desfechos diferentes.

## 110–120 min · Fechamento

Terminamos com uma especificação curta. Se outra pessoa entender algo diferente ao ler a frase, ela encontrou uma ambiguidade útil. Na próxima aula vamos descobrir quantos exemplos independentes realmente temos.

[Oriente a entrega de 30 minutos.]

Redija uma frase com usuário, tarefa, unidade e resultado esperado. Inclua uma situação que exige revisão. Peça que um colega descreva, sem ajuda, qual arquivo ele devolveria.

## Referências comentadas

Lee et al., 2022 · A No-Math Primer on the Principles of Machine Learning for Radiologists. Seminars in Ultrasound, CT and MRI 43, 133–141. https://doi.org/10.1053/j.sult.2022.02.002 — Vocabulário de aprendizagem de máquina para quem trabalha com imagens.

Othman e Alolayan, 2026 · Diagnostic Accuracy of Panoramic Radiographic Signs for Predicting Inferior Alveolar Nerve Injury Following Mandibular Third Molar Surgery: A Systematic Review and Meta-Analysis. Journal of Clinical Medicine 15, 8315. https://doi.org/10.3390/jcm15218315 — Separe os desfechos e identifique quais estudos forneceram tabelas para estimar o desempenho dos sinais panorâmicos.

Van Calster et al., 2019 · Calibration: the Achilles heel of predictive analytics. BMC Medicine. https://doi.org/10.1186/s12916-019-1466-7 — Diferencie ordenação do risco e correspondência entre probabilidade e frequência observada.

Maier-Hein et al., 2024 · Metrics reloaded: recommendations for image analysis validation. Nature Methods 21, 195–212. https://doi.org/10.1038/s41592-023-02151-z — Escolha a unidade e a métrica segundo a estrutura de interesse e o erro que importa.

Tejani et al., 2024 · Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update. Radiology: Artificial Intelligence 6, e240300. https://doi.org/10.1148/ryai.240300 — Itens 10–13 para preparo, 14–18 para referência, 19–21 para partições e 32–35 para testes e fluxo amostral.

Yerebairapura Math et al., 2025 · Augmented intelligence in oral and maxillofacial radiology: a systematic review. Oral Surgery, Oral Medicine, Oral Pathology and Oral Radiology 140, 237–250. https://doi.org/10.1016/j.oooo.2025.03.015 — Confronte os resultados de leitura assistida em diferentes tarefas.

Mertens et al., 2021 · Artificial intelligence for caries detection: Randomized trial. Journal of Dentistry 115, 103849. https://doi.org/10.1016/j.jdent.2021.103849 — Leia em conjunto os resultados de detecção e as decisões terapêuticas.

