# Aula 07 — O que os números do teste escondem

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Vou dizer apenas que o sistema acertou noventa e cinco por cento. Quem gostaria de usá-lo? Agora imaginem que a cada cem exames só cinco tenham o achado e que o sistema diga sempre não.

Uma equipe recebe a notícia de que um sistema tem 95% de acurácia. Se apenas cinco em cada cem exemplos forem positivos, uma regra que sempre responde “negativo” também acerta 95%. Ela deixa passar todos os positivos. Precisamos enxergar os quatro tipos de resultado.

Quantos alertas precisam de revisão a cada mil exames?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

Leia uma coluna de cada vez

Em mil exemplos com cem positivos de referência, um modelo sinaliza 90 deles e deixa passar 10. Dos 900 negativos, sinaliza 90 indevidamente e libera 810. Há 90 verdadeiros positivos, 10 falsos negativos, 90 falsos positivos e 810 verdadeiros negativos. A palavra verdadeiro aqui significa concordância com a referência definida.

A sensibilidade pergunta quantos positivos foram encontrados, 90 sobre 100. A especificidade pergunta quantos negativos foram reconhecidos, 810 sobre 900. O valor preditivo positivo, ou VPP, pergunta quantos alertas correspondem a positivos, 90 sobre 180. São três perguntas e três denominadores. A acurácia soma os acertos e divide pelo total.

O que muda quando o achado é raro

Mantenha sensibilidade e especificidade em 90%. Com dez positivos em mil, esperamos nove alertas corretos e 99 falsos alertas. Agora apenas nove em 108 alertas correspondem a positivos. O VPP caiu para cerca de 8,3%. Essa é uma projeção sob taxas fixas, não uma garantia sobre outro serviço.

O limiar transforma um escore em ação. Reduzi-lo inclui mais exemplos entre os alertas. Pode reduzir omissões e aumentar a fila de revisão. Um escore de 0,8 não garante probabilidade de 80%. Para interpretar escores como probabilidades, é necessário avaliar a calibração em contexto apropriado.

Antes de aceitar uma comparação

Pergunte quais equipamentos, populações e períodos estão representados. A mesma regra pode ter desempenho diferente em outro sensor. Compare erros por grupo, tamanhos de amostra e incerteza. Ao comparar leitura com e sem apoio, examine também o comportamento do profissional diante de uma sugestão errada.

O laboratório usa três pontos de uma curva ilustrativa, com taxas definidas para dois aparelhos fictícios. Os números são contagens esperadas para mil exames. A escolha de um limiar deve considerar a consequência de perder um caso e a capacidade de revisar alertas. Nenhuma opção é uma recomendação clínica.

## 40–80 min

No aparelho A, use o limiar intermediário e altere a frequência de 10% para 1%. Compare VPP e fila. Repita no aparelho B sem mudar o limiar.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Percorra a tabela começando pelos positivos da referência. Depois percorra a linha dos alertas. Pergunte por que a sensibilidade e o valor preditivo positivo usam denominadores diferentes.

Uma dupla representa a fila de revisão. A outra, a equipe que investiga omissões. Cada uma escolhe um cenário e apresenta a opção usando contagens. Depois simulem uma população com 1% de positivos e expliquem por que a mesma taxa de falsos positivos passou a pesar mais nos alertas.

## 80–110 min

O serviço tem capacidade de revisar 150 alertas por mil exames. Em uma população com 10% de positivos, o limiar intermediário do aparelho A produz 180 alertas. Discuta o que se perde ao aumentar o limiar e quais outras decisões de organização seriam possíveis.

A Odontologia define o que exige revisão e quem acompanha as omissões. A Computação relata as quatro contagens por cenário e explica os denominadores. A decisão final exige avaliar o fluxo do serviço e o desempenho em dados independentes.

[Resultado esperado] No aparelho A com 10% e corte intermediário há 90 VP, 90 FP, 10 FN e 810 VN. No corte alto há 70 VP, zero FP, 30 FN e 900 VN. Com 1% e corte intermediário há 9 VP, 99 FP, 1 FN e 891 VN. Taxas perfeitas são apenas hipóteses da simulação.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

Com 90 alertas verdadeiros e 90 falsos, qual é o VPP?

90% / 10% / 50%

[Gabarito] 50%. O denominador é o total de alertas. Há 90 positivos de referência em 180 alertas.

Se um modelo nunca sinaliza nada, mas há positivos, qual é sua sensibilidade?

Zero / Igual à acurácia / 100%

[Gabarito] Zero. Nenhum positivo foi detectado. Já o VPP fica indefinido porque não há alertas.

## 110–120 min

Troquem de aparelho e expliquem a alteração a quem coordena a fila. Um bom relatório descreve tanto o que pode ser perdido quanto o trabalho gerado pela revisão.

[Oriente a tarefa de 30 minutos.]

Escreva uma mensagem ao serviço com os quatro números, uma explicação do VPP e um motivo para revisar a escolha de limiar. Indique uma condição para suspender a simulação.

