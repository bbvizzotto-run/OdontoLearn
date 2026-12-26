# Aula 06 — Redes neurais e contornos

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Vamos esquecer por um momento a palavra inteligência. Temos nove valores e nove multiplicações. Qual lado do bloco é mais claro? Como o filtro traduz essa diferença em um número?

Na aula anterior, alguém forneceu um indicador pronto. Em uma rede convolucional, parte do aprendizado consiste em descobrir quais combinações locais dos pixels ajudam a tarefa. Vamos experimentar uma operação pequena e depois observar como avaliar um contorno.

Duas máscaras com o mesmo Dice erram no mesmo lugar?

Ao final, você deverá rastrear o caminho de um pixel em uma rede, calcular a perda de sobreposição causada por um deslocamento e interpretar um artigo de segmentação do canal mandibular em TCFC.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

Um filtro percorre a imagem

Imagine uma janela de três por três pixels. Multiplique cada intensidade pelo peso que ocupa a mesma posição e some os nove produtos. Repita o cálculo deslocando a janela. O resultado é um mapa de respostas. Um filtro que subtrai o lado esquerdo do direito responde a diferenças horizontais de intensidade, como as produzidas por uma borda vertical.

Uma rede combina muitos filtros, termos de ajuste e funções não lineares. A função ReLU substitui valores negativos por zero. No treino, uma função de perda mede o desacordo com a referência e o algoritmo atualiza os pesos para reduzir a perda. O filtro manual desta página ilustra uma operação. Ele não foi treinado para reconhecer uma estrutura.

Siga um número até o mapa de ativação

Considere três linhas idênticas de intensidades 10, 10, 90. Use em cada linha do filtro os pesos −1, 0, 1, sem inverter o núcleo. Cada linha contribui com −10 + 0 + 90 = 80. A resposta total é 240. Uma região uniforme de valor 90 produziria zero. Se a borda fosse invertida, obteríamos −240. Após a ReLU essa última resposta desapareceria. Outro filtro pode aprender a orientação oposta. Em bibliotecas de redes essa operação sem inversão costuma receber o nome de convolução, embora matematicamente corresponda a correlação cruzada. (Yamashita et al., 2018)

Como nove pesos cobrem um exame inteiro?

Aplicamos os mesmos pesos em posições diferentes. Em uma entrada de 64 × 64 com um canal, um filtro de 3 × 3 e passo um, sem preenchimento, cabe em 62 posições por eixo. O primeiro mapa tem 3.844 respostas calculadas com apenas nove pesos e um termo de ajuste. Com oito filtros a camada aprende 80 parâmetros e entrega oito mapas. O número de respostas e o de parâmetros crescem de formas diferentes.

Etapa ilustrativa · Dimensão de saída · Parâmetros treináveis

Entrada monocromática · 64 × 64 × 1 · 0

Oito filtros 3 × 3 sem preenchimento · 62 × 62 × 8 · (3 × 3 × 1 + 1) × 8 = 80

Máximo em blocos 2 × 2, passo 2 · 31 × 31 × 8 · 0

Dezesseis filtros 3 × 3 sem preenchimento · 29 × 29 × 16 · (3 × 3 × 8 + 1) × 16 = 1.168

[Aguarde as hipóteses da turma] Que informação se perde quando guardamos apenas o máximo do bloco?

[Após a tentativa] Os blocos [9, 0, 0, 0] e [0, 0, 0, 9] produzem ambos 9. O sinal forte sobrevive e a posição exata dentro do bloco desaparece. Isso importa quando a saída precisa localizar uma borda.

Do mapa à máscara

Uma rede de segmentação pode atribuir um escore a cada pixel. Um corte transforma escores em máscara binária. A equipe precisa decidir se inclui a borda, como trata regiões invisíveis e se o contorno deve ser contínuo. A promessa de automatizar o desenho não resolve divergências sobre o que desenhar.

No aprendizado por transferência, o ajuste pode começar com pesos obtidos em outra tarefa. Isso pode ajudar com poucos exemplos, mas a utilidade depende da semelhança entre contextos e deve ser comparada sob o mesmo teste. Uma resposta intensa em um mapa de filtro, isoladamente, não mostra a causa de uma decisão clínica.

Por que reduzir para depois ampliar?

Duas camadas 3 × 3 de passo um, sem dilatação, dão à unidade da segunda camada um campo receptivo teórico de 5 × 5 na entrada. A primeira combina vizinhos imediatos. A segunda recebe três dessas vizinhanças sobrepostas por eixo. A redução de escala permite combinar contexto ainda mais amplo com menos posições. O custo aparece quando tentamos voltar ao limite exato. (Yamashita et al., 2018)

Em uma U-Net, o caminho de codificação produz representações em escalas sucessivas. O decodificador recupera resolução espacial e incorpora mapas do codificador em escalas correspondentes por conexões de atalho. O mapa final pode combinar a informação de que uma faixa segue um trajeto longo com a posição de uma borda local. Uma ampliação isolada teria acesso apenas à representação reduzida.

Leia o método de Ni e colaboradores como um fluxo de trabalho

O estudo de segmentação do canal mandibular em tomografia computadorizada de feixe cônico usou uma etapa de localização de região de interesse com U-Net 2D, segmentação global e refinamento com U-Net 3D. Uma análise tridimensional pode explorar cortes vizinhos. A restrição de campo reduz a região processada, porém exige conferir se toda a estrutura permaneceu disponível para o refinamento. (Ni et al., 2024)

Conjunto do estudo · Volumes de TCFC · Pergunta

Treino · 376 · Com quais exemplos foram ajustados os pesos?

Validação · 80 · Onde se escolhe uma versão?

Teste interno · 80 · Como se comporta na origem inicial?

Teste externo · 89 · Como se comporta em três outros centros?

A soma dos três primeiros grupos é 536. Os 89 externos são adicionais. Contar cada corte como se fosse uma nova pessoa inflaria o tamanho aparente da amostra. Ao ler o artigo, procure como se estabeleceu o contorno de referência e como a resolução física foi considerada. (Ni et al., 2024)

Quanto as regiões coincidem?

O coeficiente Dice é duas vezes a área em comum dividida pela soma das áreas das duas máscaras. Se a referência tem 100 pixels, a previsão tem 80 e há 72 em comum, o Dice é 144 dividido por 180, ou 0,80. Com ambas as máscaras vazias, a fórmula é indefinida. A convenção para esse caso precisa ser informada antes da análise.

O mesmo total de pixels omitidos pode representar uma perda na extremidade ou uma interrupção no meio do trajeto. Por isso, examine localização, continuidade e distância entre bordas quando forem relevantes. Escolha as métricas de acordo com a finalidade do contorno e com a escala disponível.

Um pixel de erro tem sempre o mesmo efeito?

Desenhe duas faixas retas de mesmo comprimento L e largura w. Desloque lateralmente a segunda em d pixels inteiros. A interseção tem área L × máximo(0, w − d). As áreas individuais continuam iguais. Ao cancelar L na expressão do Dice, obtemos a relação abaixo para esta geometria.

Dice = máximo(0, w − d) / w

[Demonstração] Comparem faixas de dois e dez pixels com o mesmo deslocamento de um pixel. O que precisaríamos conhecer para expressar o erro em milímetros?

[Aguarde as hipóteses da turma] Uma faixa de dois pixels deslocada em um pixel tem Dice 0,50. E se a largura fosse dez?

[Após a tentativa] O Dice subiria para 0,90 com o mesmo desvio lateral. Compare a distribuição de espessuras antes de concluir que um modelo localiza melhor determinada estrutura.

Complete a avaliação com distâncias

A interseção sobre união, ou IoU, divide a área comum pela área coberta por pelo menos uma máscara. A distância média simétrica de superfície, ASSD, resume distâncias de uma superfície à outra nos dois sentidos. O HD95 usa o percentil 95 das distâncias de superfície conforme a implementação. Pode ocultar uma falha curta e importante. Registre espaçamento, convenção de cálculo e tratamento de máscaras vazias. (Maier-Hein et al., 2024)

No artigo de Ni, os valores de Dice foram 0,952 no teste interno e 0,960 no externo. Os de HD95 foram 0,325 e 0,288 mm, respectivamente. Esses pares descrevem dimensões distintas do desempenho. O número externo ligeiramente melhor não prova superioridade em outros serviços nem garante continuidade em cada trecho. (Ni et al., 2024)

## 55–85 min · Laboratório

Alterne os filtros e acompanhe a soma no bloco 3 × 3. Depois mova uma falha de tamanho fixo entre a ponta e o meio da faixa. Compare a forma e o Dice.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Agora olhem as duas faixas. Vou mover a falha sem mudar seu tamanho. Peçam a um colega para informar apenas o Dice e a outro para descrever a continuidade. Quem conseguiu localizar o problema?

Faça o cálculo do filtro à mão. Use apenas os três pixels da direita e os três da esquerda. Depois compare o valor calculado ao painel. Com quatro colunas omitidas, mova o defeito entre a ponta e o centro. Desenhe a interrupção com palavras para um colega que não vê a tela.

## 85–110 min · Discussão e avaliação

Um método segmenta a maior parte do trajeto, mas omite a região central. Outro encurta uma extremidade pelo mesmo número de pixels. Imagine duas tarefas, medir área total e verificar continuidade. A mesma regra de avaliação é suficiente para as duas?

A equipe clínica indica o trecho em que a falha teria maior consequência. A Computação retorna as máscaras, o Dice e uma medida complementar, como o número de componentes conectados. O grupo decide se a medida reflete a pergunta original.

Inspecione a falha móvel do laboratório. Acrescente à tabela de sobreposição o número de componentes conectados e a localização da interrupção. Decida com um radiologista qual trecho exige análise separada e como registrar uma extremidade sem referência confiável.

[Resultado esperado da oficina] O filtro vertical soma 180, 185 e 190 e subtrai 20, 30 e 40. A resposta é 465. Com quatro colunas omitidas sobram 80 de 100 pixels. O Dice é 160 sobre 180, cerca de 0,889. A falha central cria dois componentes.

[Faça a votação antes de comentar cada resposta.]

1. Com áreas 100 e 80 e interseção 72, qual o Dice?

0,72 / 0,80 / 0,90

[Gabarito] 0,80. Duas vezes 72 dividido por 180 resulta em 0,80.

2. Qual afirmação sobre o filtro é válida?

Uma resposta alta confirma doença / O filtro manual já é uma rede treinada / Ele responde a um padrão local de intensidades

[Gabarito] Ele responde a um padrão local de intensidades. A operação é matemática. O significado depende do modelo, dos exemplos e da tarefa.

3. Quantos parâmetros têm oito filtros 3 × 3 de um canal com um termo de ajuste por filtro?

80 / 72 / 3.844

[Gabarito] 80. Cada filtro tem nove pesos e um termo adicional.

4. Uma faixa de largura cinco se desloca um pixel lateralmente. Qual o Dice?

0,20 / 0,80 / 1,00

[Gabarito] 0,80. A interseção mantém quatro das cinco colunas ao longo de todo o comprimento.

5. Uma máscara apresenta uma interrupção muito curta. Qual análise complementa o Dice?

Contar arquivos / Observar só a resolução da tela / Verificar continuidade e localização do erro

[Gabarito] Verificar continuidade e localização do erro. Uma interrupção local pode ter pouco efeito na área comum e ainda alterar a conectividade.

## 110–120 min · Fechamento

O número resume parte do comportamento. O especialista ajuda a escolher o que mais precisa ser observado. Levem essa pergunta para a próxima aula, quando vamos contar erros de classificação.

[Oriente a entrega de 30 minutos.]

Anote a soma de um filtro e as áreas das máscaras. Explique qual das duas falhas interrompe a continuidade e proponha uma segunda medida.

## Referências comentadas

Yamashita et al., 2018 · Convolutional neural networks: an overview and application in radiology. Insights into Imaging. https://doi.org/10.1007/s13244-018-0639-9 — Convolução, redução espacial, treinamento e sobreajuste em Radiologia.

Ni et al., 2024 · Towards clinically applicable automated mandibular canal segmentation on CBCT. Journal of Dentistry 144, 104931. https://doi.org/10.1016/j.jdent.2024.104931 — Leia as medidas de superfície junto com as de sobreposição nos dois testes.

Maier-Hein et al., 2024 · Metrics reloaded: recommendations for image analysis validation. Nature Methods 21, 195–212. https://doi.org/10.1038/s41592-023-02151-z — Escolha a unidade e a métrica segundo a estrutura de interesse e o erro que importa.

Büttner et al., 2024 · Core outcomes measures in dental computer vision studies (DentalCOMS). Journal of Dentistry 150, 105318. https://doi.org/10.1016/j.jdent.2024.105318 — Consenso sobre níveis de análise e medidas de desempenho em Odontologia.

