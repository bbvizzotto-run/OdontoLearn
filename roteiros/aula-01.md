# Aula 01 — Do raciocínio clínico à IA

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Abram a aula sem olhar as opções. Imaginem que eu acabei de pedir para vocês avaliarem uma panorâmica. Qual pergunta cada um achou que precisava responder? Vou anotar três verbos e pedir que alguém desenhe a saída esperada.

Imagine que uma equipe peça um programa para “avaliar terceiros molares”. A Computação poderia entregar um sistema que localiza o dente, enquanto a Radiologia esperava saber se o recorte permite avaliar a projeção das raízes em relação ao canal. Os dois trabalhos começam com imagens parecidas e terminam em respostas diferentes.

Quem escolhe o que a máquina deve responder?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

O que significa aprender?

Inteligência artificial é um campo amplo que inclui sistemas baseados em conhecimento e métodos que aprendem padrões. Em uma regra explícita, alguém escreve a condição e a consequência. Em aprendizado de máquina, ou machine learning, uma família de funções é escolhida e parâmetros são ajustados a partir de exemplos. Aprendizado profundo é uma parte desse campo que usa redes com várias camadas para aprender representações.

Se a equipe fixa que todo recorte incompleto deve voltar para revisão, escreveu uma regra. Se mostra exemplos de recortes aceitáveis e inadequados para que um algoritmo aprenda a distingui-los, realizou aprendizado supervisionado. O exemplo acompanhado de uma resposta é chamado de exemplo rotulado. A decisão sobre o que conta como aceitável continua nas mãos de quem definiu a tarefa.

Uma imagem, três perguntas

A classificação responde por uma unidade, por exemplo, se a região é avaliável. A detecção indica onde estão os objetos, frequentemente por retângulos. A segmentação atribui uma categoria a cada pixel para representar a extensão de uma estrutura. Uma caixa pode conter muito fundo. Uma máscara pode delimitar o canal e ainda assim não responder se o exame é suficiente para determinada finalidade.

Na experiência educacional do OpenDDR, descrever achados é uma forma de discutir hipóteses diferenciais. A simulação desta aula usa uma regra inventada sobre visibilidade. Ela permite seguir a origem de uma resposta, sem reproduzir o motor do OpenDDR. Uma hipótese sugerida por software não serve sozinha como diagnóstico confirmado ou como rótulo de referência.

Como perguntar ao especialista

Comece com um verbo e uma unidade. “Classificar cada recorte de terceiro molar quanto à possibilidade de avaliar a sobreposição aparente na projeção.” Agora pergunte o que torna a resposta impossível. Se uma borda importante ficou fora do quadro, há motivo para pedir revisão do recorte. A ausência de informação não sustenta uma resposta negativa.

Uma revisão de 16 estudos de leitura assistida encontrou diferenças entre tarefas. Em uma delas, a acurácia aumentou enquanto a sensibilidade diminuiu. Pergunte qual desempenho interessa ao serviço e com quem o sistema será comparado. Guarde essa questão para a aula 7.

## 40–80 min

Troque o descritor de visibilidade mantendo o restante fixo. Depois mude a tarefa e explique por que a anotação necessária mudou.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Mostre o efeito de ocultar o canal. Pergunte quem escreveu a condição de revisão. Depois peça que uma dupla defenda por que um retângulo seria insuficiente para medir o contorno.

Uma dupla descreve apenas o que vê no esquema. Outra escolhe a forma da saída sem ouvir o nome da tarefa. Troquem os papéis. Se alguém pedir uma máscara para responder “o campo está completo?”, pergunte se a máscara é o produto necessário ou uma etapa intermediária.

## 80–110 min

A equipe solicita “uma IA para lesões”. Antes de aceitar, compare dois pedidos. O primeiro é recuperar uma lista de hipóteses com base em descritores escolhidos por um especialista. O segundo é localizar uma alteração em uma imagem ainda não anotada. Em qual deles a entrada já contém julgamento de um leitor? Quem poderia produzir a referência do segundo?

A Odontologia valida o significado da pergunta e os casos sem resposta. A Computação devolve uma amostra de entrada e saída. As duas áreas aceitam a tarefa quando conseguem apontar uma situação em que a ferramenta precisa se abster.

[Resultado esperado] A visibilidade depende de o recorte preservar o campo. Deslocar a faixa altera a relação projetada, sem recuperar uma região excluída. Uma caixa não informa os pixels do canal. O OpenDDR é a motivação pedagógica, e o exercício é uma regra criada para esta aula.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

A equipe quer desenhar o trajeto visível do canal, pixel por pixel. Que saída solicitar?

Uma classe por exame / Uma máscara de segmentação / Um retângulo por dente

[Gabarito] Uma máscara de segmentação. Uma máscara dá a posição dos pixels. Uma caixa delimita uma área e uma classe resume uma unidade inteira.

Se o algoritmo recebe a regra pronta, o que ele aprendeu com exemplos?

Nenhum parâmetro nessa regra / O diagnóstico de cada imagem / Uma rede neural

[Gabarito] Nenhum parâmetro nessa regra. Executar uma condição programada é diferente de estimar seus parâmetros com dados.

## 110–120 min

Terminamos com uma especificação curta. Se outra pessoa entender algo diferente ao ler a frase, ela encontrou uma ambiguidade útil. Na próxima aula vamos descobrir quantos exemplos independentes realmente temos.

[Oriente a tarefa de 30 minutos.]

Redija uma frase com usuário, tarefa, unidade e resultado esperado. Inclua uma situação que exige revisão. Peça que um colega descreva, sem ajuda, qual arquivo ele devolveria.

