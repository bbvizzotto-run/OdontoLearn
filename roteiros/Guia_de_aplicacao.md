# Guia de aplicação das oficinas

Use as respostas como apoio à discussão após a tentativa independente. Os dados são sintéticos.

## 01 — Do raciocínio clínico à IA

A equipe solicita “uma IA para lesões”. Antes de aceitar, compare dois pedidos. O primeiro é recuperar uma lista de hipóteses com base em descritores escolhidos por um especialista. O segundo é localizar uma alteração em uma imagem ainda não anotada. Em qual deles a entrada já contém julgamento de um leitor? Quem poderia produzir a referência do segundo?

Uma dupla descreve apenas o que vê no esquema. Outra escolhe a forma da saída sem ouvir o nome da tarefa. Troquem os papéis. Se alguém pedir uma máscara para responder “o campo está completo?”, pergunte se a máscara é o produto necessário ou uma etapa intermediária.

**Divisão de responsabilidades**

A Odontologia valida o significado da pergunta e os casos sem resposta. A Computação devolve uma amostra de entrada e saída. As duas áreas aceitam a tarefa quando conseguem apontar uma situação em que a ferramenta precisa se abster.

**Resultado para discussão**

A visibilidade depende de o recorte preservar o campo. Deslocar a faixa altera a relação projetada, sem recuperar uma região excluída. Uma caixa não informa os pixels do canal. O OpenDDR é a motivação pedagógica, e o exercício é uma regra criada para esta aula.

## 02 — De um exame a um conjunto de dados

O serviço entrega 50 panorâmicas de 40 pessoas. Cada imagem gera um lado direito, um esquerdo e uma cópia comprimida de cada lado. Quantas linhas aparecem na planilha? Se a pergunta for sobre pacientes, qual número deve permanecer no resumo? E se dois exames da mesma pessoa tiverem sido feitos em dias diferentes?

A primeira dupla separa as linhas por arquivo. A segunda procura a mesma pessoa em mais de uma coluna e inspeciona os aparelhos. Troquem apenas um código de pessoa por vez e anotem a primeira divisão que respeita os grupos. Discutam se ela permite avaliar o efeito do sensor.

**Divisão de responsabilidades**

A Radiologia descreve a origem, a população e os critérios de seleção. A Computação devolve contagens de pessoas, exames e regiões por conjunto, além da tabela entre sensor e rótulo. O grupo só prossegue quando identifica quem pode acessar cada versão.

**Resultado para discussão**

Na situação discutida há 200 derivados de 50 exames e 40 pessoas. No laboratório, P01 e P03 vazam na partida. Uma divisão possível é P01 e P02 no treino, P03 e P04 na validação e P05 e P06 no teste. Ainda falta cruzar aparelho e classe.

## 03 — O que muda quando tratamos uma imagem?

A equipe recebe uma cópia de 120 pixels de largura e precisa saber se a compressão ou a reamostragem apagou um traço fino. Compare primeiro duas cópias de 480 pixels em qualidades diferentes e depois duas de dimensões diferentes na mesma qualidade. Explique quais condições devem ficar fixas.

Uma pessoa controla a janela e outra anota o contraste local antes de revelar o tamanho do arquivo. Na segunda rodada troquem de operador. Quem usa leitor de tela pode comparar os valores registrados e indicar em que etapa o contraste entre traços vizinhos mais diminuiu.

**Divisão de responsabilidades**

A Radiologia define antes da comparação quais detalhes interessam. A Computação fornece o histórico de conversão e um par de versões alinhadas. Ambas documentam se o resultado vale para aquela tarefa e quais perguntas permaneceram abertas.

**Resultado para discussão**

Com centro 128 e largura 256 a janela didática preserva os tons de origem. A diferença residual em 480 pixels vem da codificação JPEG. Ao reduzir para 120, traços alternados de um pixel tendem a se misturar. O tamanho em bytes depende do navegador. Evite exigir um valor exato.

## 04 — Como especialistas produzem uma referência

Um terceiro leitor discorda dos dois primeiros. Ele vê uma linha que os outros consideraram encoberta. O grupo deve votar, revisar o critério ou registrar que o exemplo não permite uma conclusão? Defina uma situação em que uma decisão por maioria esconderia o problema.

Cada participante responde sozinho. Compare primeiro a diferença entre “não” e “não avaliável”. Só depois discuta o toque de bordas. Se o grupo mudar a instrução, entregue a regra revisada a alguém que ainda não participou da conversa e peça outra leitura.

**Divisão de responsabilidades**

A Odontologia mantém o manual e registra a arbitragem. A Computação conserva leitura, versão e justificativa em campos separados. A equipe deve conseguir reconstituir as respostas que existiam antes do consenso.

**Resultado para discussão**

Aplicando a regra desta oficina, a sequência é sim, não, não avaliável, revisão, não avaliável, sim. O leitor simulado diverge em S03 e S04. Há quatro acordos em seis, ou 66,7%. Concordar com o leitor simulado não é o objetivo da atividade.

## 05 — Como o modelo aprende com exemplos

Um exemplo com indicador 45 foi reavaliado. O novo leitor acredita que a imagem é suficiente para uma tarefa simples, enquanto o primeiro usou uma tarefa mais exigente. A equipe está diante de uma leitura equivocada ou de duas definições diferentes do objetivo?

Registre a rodada inicial, altere só a resposta do indicador 45 e registre novamente. Descreva em voz alta qual linha da validação muda de previsão. Antes de abrir o teste, escreva qual versão adotaria e o motivo. Discuta se um indicador de nitidez basta quando o campo está cortado.

**Divisão de responsabilidades**

O profissional documenta o motivo de uma revisão. A Computação compara versões com o mesmo conjunto de validação e identifica as linhas afetadas. A equipe conserva o teste fechado até completar a escolha e registra qualquer uso anterior dos resultados.

**Resultado para discussão**

O corte inicial é 46, com um erro em seis na validação. A inversão em 45 leva o corte a 36 e inclui indevidamente o indicador 40. Agora há dois erros. Na versão inicial, o teste erra 44 e 66. Esses números dependem dos exemplos inventados.

## 06 — Redes neurais e contornos

Um método segmenta a maior parte do trajeto, mas omite a região central. Outro encurta uma extremidade pelo mesmo número de pixels. Imagine duas tarefas, medir área total e verificar continuidade. A mesma regra de avaliação é suficiente para as duas?

Faça o cálculo do filtro à mão. Use apenas os três pixels da direita e os três da esquerda. Depois compare o valor calculado ao painel. Com quatro colunas omitidas, mova o defeito entre a ponta e o centro. Desenhe a interrupção com palavras para um colega que não vê a tela.

**Divisão de responsabilidades**

A equipe clínica indica o trecho em que a falha teria maior consequência. A Computação retorna as máscaras, o Dice e uma medida complementar, como o número de componentes conectados. O grupo decide se a medida reflete a pergunta original.

**Resultado para discussão**

O filtro vertical soma 180, 185 e 190 e subtrai 20, 30 e 40. A resposta é 465. Com quatro colunas omitidas sobram 80 de 100 pixels. O Dice é 160 sobre 180, cerca de 0,889. A falha central cria dois componentes.

## 07 — O que os números do teste escondem

O serviço tem capacidade de revisar 150 alertas por mil exames. Em uma população com 10% de positivos, o limiar intermediário do aparelho A produz 180 alertas. Discuta o que se perde ao aumentar o limiar e quais outras decisões de organização seriam possíveis.

Uma dupla representa a fila de revisão. A outra, a equipe que investiga omissões. Cada uma escolhe um cenário e apresenta a opção usando contagens. Depois simulem uma população com 1% de positivos e expliquem por que a mesma taxa de falsos positivos passou a pesar mais nos alertas.

**Divisão de responsabilidades**

A Odontologia define o que exige revisão e quem acompanha as omissões. A Computação relata as quatro contagens por cenário e explica os denominadores. A decisão final exige avaliar o fluxo do serviço e o desempenho em dados independentes.

**Resultado para discussão**

No aparelho A com 10% e corte intermediário há 90 VP, 90 FP, 10 FN e 810 VN. No corte alto há 70 VP, zero FP, 30 FN e 900 VN. Com 1% e corte intermediário há 9 VP, 99 FP, 1 FN e 891 VN. Taxas perfeitas são apenas hipóteses da simulação.

## 08 — Protocolo entre Odontologia e Computação

O serviço devolve a ficha dizendo que “revisar a imagem” não explica o que fazer. Transforme a frase em uma ação verificável. Quem recupera a versão de origem? Quem confirma que o contexto agora é suficiente? O que o sistema deve devolver se a falha persistir?

Preencham uma primeira versão sem consultar o exemplo. Exportem a ficha e enviem pelo canal institucional para a dupla revisora. Ela aplica a regra a S03 e S04 e devolve as dúvidas. Só então comparem com o exemplo, preservem a primeira versão e escrevam a segunda.

**Divisão de responsabilidades**

O serviço avalia se a ficha ajuda no trabalho. A equipe de desenvolvimento demonstra uma correção reproduzível. Quem coordena registra os responsáveis e o prazo de revisão. Cada participante apresenta individualmente uma limitação que ainda exige evidência.

**Resultado para discussão**

Uma entrega aceitável separa dado ausente de resposta negativa, registra a mudança da regra, nomeia papéis e estabelece uma condição de interrupção. Não há uma ficha única. Um bom teste é obter de outro grupo a mesma decisão para um caso que não aparece entre os exemplos do manual.

