# Aula 07 — O que os números do teste escondem

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Vou dizer apenas que o sistema acertou noventa e cinco por cento. Quem gostaria de usá-lo? Agora imaginem que a cada cem exames só cinco tenham o achado e que o sistema diga sempre não.

Uma equipe recebe a notícia de que um sistema tem 95% de acurácia. Se apenas cinco em cada cem exemplos forem positivos, uma regra que sempre responde “negativo” também acerta 95%. Ela deixa passar todos os positivos. Precisamos enxergar os quatro tipos de resultado.

Quantos alertas precisam de revisão a cada mil exames?

Ao final você deverá explicar por que a mesma sensibilidade produz filas diferentes, distinguir ordenação de calibração e defender um limiar com base nas consequências e na incerteza.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

Leia uma coluna de cada vez

Em mil exemplos com cem positivos de referência, um modelo sinaliza 90 deles e deixa passar 10. Dos 900 negativos, sinaliza 90 indevidamente e libera 810. Há 90 verdadeiros positivos, 10 falsos negativos, 90 falsos positivos e 810 verdadeiros negativos. A palavra verdadeiro aqui significa concordância com a referência definida.

A sensibilidade pergunta quantos positivos foram encontrados, 90 sobre 100. A especificidade pergunta quantos negativos foram reconhecidos, 810 sobre 900. O valor preditivo positivo, ou VPP, pergunta quantos alertas correspondem a positivos, 90 sobre 180. São três perguntas e três denominadores. A acurácia soma os acertos e divide pelo total.

Quem entra em cada denominador?

Reconstrua a tabela deste exemplo fictício. Leia primeiro a coluna dos cem positivos de referência e depois a linha dos 180 alertas. A primeira acompanha os casos que o serviço gostaria de encontrar. A segunda acompanha as chamadas que alguém precisará revisar. (Google, Machine Learning Crash Course)

Decisão · Referência positiva · Referência negativa · Total

Alerta · 90 VP · 90 FP · 180

Sem alerta · 10 FN · 810 VN · 820

Total · 100 · 900 · 1.000

A precisão positiva é 90/180. O valor preditivo negativo é 810/820, ou 98,8%. Há um detalhe desconfortável. A regra que nunca alerta também acertaria 900 dos mil casos, mas perderia todos os cem positivos. Use essa referência simples sempre que uma apresentação mostrar somente acurácia.

F1 = 2 VP / (2 VP + FP + FN) = 180 / 280 ≈ 0,643

O F1 sintetiza a precisão positiva e a sensibilidade pela média harmônica. Os verdadeiros negativos não entram diretamente nessa fórmula. O consenso DentalCOMS ajuda a selecionar medidas e níveis de avaliação em visão computacional odontológica. Antes de montar a tabela, declare se conta superfícies, dentes, exames ou pessoas. (Büttner et al., 2024)

[Aguarde as hipóteses da turma] Um modelo acerta 19 dentes e erra um em um exame. Qual a acurácia por paciente?

[Após a tentativa] Falta definir como os resultados serão agregados. Se a decisão for encaminhar quando qualquer dente for positivo, um único falso positivo pode alterar a decisão. Se o erro ocorrer em um exame já encaminhado por outro dente, a decisão agregada pode permanecer igual.

O que muda quando o achado é raro

Mantenha sensibilidade e especificidade em 90%. Com dez positivos em mil, esperamos nove alertas corretos e 99 falsos alertas. Agora apenas nove em 108 alertas correspondem a positivos. O VPP caiu para cerca de 8,3%. Essa é uma projeção sob taxas fixas, não uma garantia sobre outro serviço.

O limiar transforma um escore em ação. Reduzi-lo inclui mais exemplos entre os alertas. Pode reduzir omissões e aumentar a fila de revisão. Um escore de 0,8 não garante probabilidade de 80%. Para interpretar escores como probabilidades, é necessário avaliar a calibração em contexto apropriado.

O que uma meta-análise permite prever para a nossa fila?

Carvalho e colegas incluíram 21 estudos na revisão sobre cárie proximal em radiografias interproximais. As estimativas combinadas foram 0,94 para sensibilidade e 0,91 para especificidade. Nos estudos, os valores preditivos positivos variaram de 0,15 a 0,87. Observe a amplitude antes de transportar uma estimativa para uma população com outro perfil de encaminhamento. (Carvalho et al., 2024)

Faça uma projeção puramente aritmética. Em 10.000 unidades com 2% de positivos e taxas hipoteticamente fixas de 0,94 e 0,91, esperaríamos 188 verdadeiros positivos e 882 falsos positivos. Haveria 1.070 alertas e VPP de 17,6%. As taxas agregadas de estudos diferentes não definem um ponto de operação garantido para um produto local.

Um modelo pode ordenar bem e exagerar o risco

Quatro casos em ordem de escore são A negativo 0,10, B positivo 0,40, C negativo 0,60 e D positivo 0,90. Há quatro pares positivo versus negativo. B supera A e perde para C. D supera A e C. A área sob a curva ROC é 3/4 = 0,75 nessa série sem empates. Eleve cada escore ao quadrado. A ordem e a área ficam iguais, embora 0,60 passe a 0,36 e mude de lado no corte 0,50. (Hanley e McNeil, 1982)

A curva ROC relaciona sensibilidade com a fração de falsos positivos ao variar o corte. Na curva precisão versus revocação, o eixo vertical mostra o VPP e o horizontal, a sensibilidade. A prevalência influencia a interpretação dessa segunda curva. Nenhuma das duas verifica sozinha se probabilidades anunciadas correspondem a frequências observadas. (Büttner et al., 2024) (Van Calster et al., 2019)

[Aguarde as hipóteses da turma] Em uma faixa com previsão média de 0,80, ocorreram 52 positivos em 100. O que comunicar?

[Após a tentativa] Na faixa, a frequência observada foi 0,52 e a diferença para o previsto foi 0,28. Mostre o número de observações, examine a incerteza e as demais faixas. Investigue mudança de população. Recalibrar com esses mesmos dados exige outra avaliação independente.

Antes de aceitar uma comparação

Pergunte quais equipamentos, populações e períodos estão representados. A mesma regra pode ter desempenho diferente em outro sensor. Compare erros por grupo, tamanhos de amostra e incerteza. Ao comparar leitura com e sem apoio, examine também o comportamento do profissional diante de uma sugestão errada.

O laboratório usa três pontos de uma curva ilustrativa, com taxas definidas para dois aparelhos fictícios. Os números são contagens esperadas para mil exames. A escolha de um limiar deve considerar a consequência de perder um caso e a capacidade de revisar alertas. Nenhuma opção é uma recomendação clínica.

Um limiar é também uma decisão de trabalho

Em uma série fictícia com cem positivos e novecentos negativos, compare duas opções. A encontra 95 positivos e dispara 180 falsos alertas. B encontra 80 positivos e dispara 45 falsos alertas. A exige revisar 275 alertas e B exige 125. A poupa quinze omissões à custa de 135 falsos alertas adicionais. Quanto pesa cada consequência?

penalidade ilustrativa = falsos positivos + peso × falsos negativos

[Demonstração] Testem os pesos um, nove e quinze. Em qual cenário a equipe ainda tem capacidade para revisar os alertas? Quem definiu a penalidade?

Com peso nove há empate. Mesmo nesse ponto as filas continuam diferentes. As unidades de penalidade são convenções didáticas. Uma equipe real teria de estudar consequências, capacidade, distribuição dos danos e como a leitura humana responde às sugestões.

Dê tamanho à incerteza

Nove acertos em dez positivos e noventa em cem produzem 90% de sensibilidade. Na primeira amostra, reclassificar um caso muda dez pontos percentuais. Na segunda, apenas um. Como aproximação para proporções com amostras independentes, o erro padrão estimado é a raiz de p(1−p)/n. Com 90 em cem é 0,03. Para amostras pequenas ou valores extremos, prefira intervalos adequados ao desenho. Se vários dentes pertencem à mesma pessoa, reamostrar pessoas inteiras preserva essa dependência.

## 55–85 min · Laboratório

No aparelho A, use o limiar intermediário e altere a frequência de 10% para 1%. Compare VPP e fila. Repita no aparelho B sem mudar o limiar.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Percorra a tabela começando pelos positivos da referência. Depois percorra a linha dos alertas. Pergunte por que a sensibilidade e o valor preditivo positivo usam denominadores diferentes.

Uma dupla representa a fila de revisão. A outra, a equipe que investiga omissões. Cada uma escolhe um cenário e apresenta a opção usando contagens. Depois simulem uma população com 1% de positivos e expliquem por que a mesma taxa de falsos positivos passou a pesar mais nos alertas.

## 85–110 min · Discussão e avaliação

O serviço tem capacidade de revisar 150 alertas por mil exames. Em uma população com 10% de positivos, o limiar intermediário do aparelho A produz 180 alertas. Discuta o que se perde ao aumentar o limiar e quais outras decisões de organização seriam possíveis.

A Odontologia define o que exige revisão e quem acompanha as omissões. A Computação relata as quatro contagens por cenário e explica os denominadores. A decisão final exige avaliar o fluxo do serviço e o desempenho em dados independentes.

Prepare uma nota para a coordenação com duas opções de limiar, demanda estimada por turno, omissões, taxa de positivos no serviço e casos fora do escopo. Diga em que condições sua escolha mudaria e como verificaria isso sem ajustar no teste.

[Resultado esperado da oficina] No aparelho A com 10% e corte intermediário há 90 VP, 90 FP, 10 FN e 810 VN. No corte alto há 70 VP, zero FP, 30 FN e 900 VN. Com 1% e corte intermediário há 9 VP, 99 FP, 1 FN e 891 VN. Taxas perfeitas são apenas hipóteses da simulação.

[Faça a votação antes de comentar cada resposta.]

1. Com 90 alertas verdadeiros e 90 falsos, qual é o VPP?

90% / 10% / 50%

[Gabarito] 50%. O denominador é o total de alertas. Há 90 positivos de referência em 180 alertas.

2. Se um modelo nunca sinaliza nada, mas há positivos, qual é sua sensibilidade?

Zero / Igual à acurácia / 100%

[Gabarito] Zero. Nenhum positivo foi detectado. Já o VPP fica indefinido porque não há alertas.

3. Qual estratégia também obtém 90% de acurácia em uma série com 10% de positivos?

Marcar todos como positivos / Marcar todos como negativos / Alertar aleatoriamente em metade

[Gabarito] Marcar todos como negativos. Classificar todos como negativos acerta os 900 negativos e omite todos os positivos.

4. Elevar todos os escores entre zero e um ao quadrado preserva o quê?

A ordem e a área ROC / As probabilidades individuais / Todas as decisões no limiar 0,50

[Gabarito] A ordem e a área ROC. A transformação é estritamente crescente no intervalo.

5. Qual peso equilibra as duas opções da simulação?

3 / 15 / 9

[Gabarito] 9. São 135 falsos positivos adicionais para evitar quinze omissões.

## 110–120 min · Fechamento

Troquem de aparelho e expliquem a alteração a quem coordena a fila. Um bom relatório descreve tanto o que pode ser perdido quanto o trabalho gerado pela revisão.

[Oriente a entrega de 30 minutos.]

Escreva uma mensagem ao serviço com os quatro números, uma explicação do VPP e um motivo para revisar a escolha de limiar. Indique uma condição para suspender a simulação.

## Referências comentadas

Google, Machine Learning Crash Course · Classification: Accuracy, recall, precision, and related metrics. Material de formação em aprendizagem de máquina. https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall — Compare os denominadores das métricas em classificação binária.

Büttner et al., 2024 · Core outcomes measures in dental computer vision studies (DentalCOMS). Journal of Dentistry 150, 105318. https://doi.org/10.1016/j.jdent.2024.105318 — Consenso sobre níveis de análise e medidas de desempenho em Odontologia.

Carvalho et al., 2024 · Diagnostic accuracy of artificial intelligence for approximal caries on bitewing radiographs: A systematic review and meta-analysis. Journal of Dentistry, 105388. https://doi.org/10.1016/j.jdent.2024.105388 — Observe a amplitude dos valores preditivos entre estudos.

Van Calster et al., 2019 · Calibration: the Achilles heel of predictive analytics. BMC Medicine. https://doi.org/10.1186/s12916-019-1466-7 — Diferencie ordenação do risco e correspondência entre probabilidade e frequência observada.

Hanley e McNeil, 1982 · The meaning and use of the area under a receiver operating characteristic (ROC) curve. Radiology 143, 29–36. https://doi.org/10.1148/radiology.143.1.7063747 — Interprete a área como probabilidade de ordenar corretamente um par de casos.

