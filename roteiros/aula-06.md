# Aula 06 — Redes neurais e contornos

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Vamos esquecer por um momento a palavra inteligência. Temos nove valores e nove multiplicações. Qual lado do bloco é mais claro? Como o filtro traduz essa diferença em um número?

Na aula anterior, alguém forneceu um indicador pronto. Em uma rede convolucional, parte do aprendizado consiste em descobrir quais combinações locais dos pixels ajudam a tarefa. Vamos experimentar uma operação pequena e depois observar como avaliar um contorno.

Duas máscaras com o mesmo Dice erram no mesmo lugar?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

Um filtro percorre a imagem

Imagine uma janela de três por três pixels. Multiplique cada intensidade pelo peso que ocupa a mesma posição e some os nove produtos. Repita o cálculo deslocando a janela. O resultado é um mapa de respostas. Um filtro que subtrai o lado esquerdo do direito responde a diferenças horizontais de intensidade, como as produzidas por uma borda vertical.

Uma rede combina muitos filtros, termos de ajuste e funções não lineares. A função ReLU substitui valores negativos por zero. No treino, uma função de perda mede o desacordo com a referência e o algoritmo atualiza os pesos para reduzir a perda. O filtro manual desta página ilustra uma operação. Ele não foi treinado para reconhecer uma estrutura.

Do mapa à máscara

Uma rede de segmentação pode atribuir um escore a cada pixel. Um corte transforma escores em máscara binária. A equipe precisa decidir se inclui a borda, como trata regiões invisíveis e se o contorno deve ser contínuo. A promessa de automatizar o desenho não resolve divergências sobre o que desenhar.

No aprendizado por transferência, o ajuste pode começar com pesos obtidos em outra tarefa. Isso pode ajudar com poucos exemplos, mas a utilidade depende da semelhança entre contextos e deve ser comparada sob o mesmo teste. Uma resposta intensa em um mapa de filtro, isoladamente, não mostra a causa de uma decisão clínica.

Quanto as regiões coincidem?

O coeficiente Dice é duas vezes a área em comum dividida pela soma das áreas das duas máscaras. Se a referência tem 100 pixels, a previsão tem 80 e há 72 em comum, o Dice é 144 dividido por 180, ou 0,80. Com ambas as máscaras vazias, a fórmula é indefinida. A convenção para esse caso precisa ser informada antes da análise.

O mesmo total de pixels omitidos pode representar uma perda na extremidade ou uma interrupção no meio do trajeto. Por isso, examine localização, continuidade e distância entre bordas quando forem relevantes. Escolha as métricas de acordo com a finalidade do contorno e com a escala disponível.

## 40–80 min

Alterne os filtros e acompanhe a soma no bloco 3 × 3. Depois mova uma falha de tamanho fixo entre a ponta e o meio da faixa. Compare a forma e o Dice.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Agora olhem as duas faixas. Vou mover a falha sem mudar seu tamanho. Peçam a um colega para informar apenas o Dice e a outro para descrever a continuidade. Quem conseguiu localizar o problema?

Faça o cálculo do filtro à mão. Use apenas os três pixels da direita e os três da esquerda. Depois compare o valor calculado ao painel. Com quatro colunas omitidas, mova o defeito entre a ponta e o centro. Desenhe a interrupção com palavras para um colega que não vê a tela.

## 80–110 min

Um método segmenta a maior parte do trajeto, mas omite a região central. Outro encurta uma extremidade pelo mesmo número de pixels. Imagine duas tarefas, medir área total e verificar continuidade. A mesma regra de avaliação é suficiente para as duas?

A equipe clínica indica o trecho em que a falha teria maior consequência. A Computação retorna as máscaras, o Dice e uma medida complementar, como o número de componentes conectados. O grupo decide se a medida reflete a pergunta original.

[Resultado esperado] O filtro vertical soma 180, 185 e 190 e subtrai 20, 30 e 40. A resposta é 465. Com quatro colunas omitidas sobram 80 de 100 pixels. O Dice é 160 sobre 180, cerca de 0,889. A falha central cria dois componentes.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

Com áreas 100 e 80 e interseção 72, qual o Dice?

0,72 / 0,80 / 0,90

[Gabarito] 0,80. Duas vezes 72 dividido por 180 resulta em 0,80.

Qual afirmação sobre o filtro é válida?

Uma resposta alta confirma doença / O filtro manual já é uma rede treinada / Ele responde a um padrão local de intensidades

[Gabarito] Ele responde a um padrão local de intensidades. A operação é matemática. O significado depende do modelo, dos exemplos e da tarefa.

## 110–120 min

O número resume parte do comportamento. O especialista ajuda a escolher o que mais precisa ser observado. Levem essa pergunta para a próxima aula, quando vamos contar erros de classificação.

[Oriente a tarefa de 30 minutos.]

Anote a soma de um filtro e as áreas das máscaras. Explique qual das duas falhas interrompe a continuidade e proponha uma segunda medida.

