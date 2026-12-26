# Aula 03 — O que muda quando tratamos uma imagem?

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Vamos seguir a linha mais fina do padrão. Em qual trecho ela parece começar e terminar? Antes de mexer em qualquer controle, escolham o detalhe que vocês se comprometem a observar.

Uma colega enxerga uma linha fina no arquivo de origem. Na cópia recebida pela equipe de desenvolvimento, a linha parece interrompida. Antes de discutir a anatomia, precisamos reproduzir a transformação e localizar o passo em que as versões se afastaram.

A linha sumiu na aquisição ou na cópia?

Ao final você deverá localizar onde um detalhe se perdeu, transportar uma marcação entre duas matrizes e desenhar um teste para descobrir se uma cópia ainda serve à tarefa.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

Da matriz à tela

Uma imagem em tons de cinza pode ser vista como uma matriz de números. Em oito bits sem sinal, há 256 códigos, de 0 a 255. A imagem de origem pode ter mais níveis. Dimensões em pixels descrevem quantas amostras foram armazenadas. Para transformar uma distância em pixels em medida física, é preciso conhecer escala, geometria e condições de aquisição pertinentes.

A janela define quais intensidades vão ocupar a faixa exibida. Seu centro desloca essa faixa e a largura controla o intervalo. Uma janela estreita amplia diferenças dentro dela e pode tornar dois valores fora dela igualmente brancos ou pretos. Mudar a visualização preservando a matriz de origem é diferente de exportar definitivamente a tela ajustada.

O que exatamente chegou ao programa?

Uma linha possui códigos 104, 104, 112, 104. No arquivo há uma diferença de oito unidades. Agora pergunte a quem fez a exportação se o programa recebeu a matriz de valores armazenados, valores após uma transformação de modalidade ou uma captura do monitor. Em um objeto DICOM monocromático essas etapas podem ter significados distintos. Examine primeiro a interpretação dos pixels e as transformações aplicáveis ao objeto. Em seguida, procure os parâmetros ou a tabela de apresentação dos tons de interesse. (DICOM PS3.3, 2024e)

Para visualizar o princípio, use a escala linear simplificada abaixo. C é o centro, W é a largura positiva e limitar significa cortar valores menores que zero ou maiores que um. O simulador arredonda a saída para oito bits. A função LINEAR padrão do DICOM tem convenções próprias de meio nível, largura menos um e caso especial para largura um. O exercício contínuo ilustra a janela e não implementa um leitor DICOM. (DICOM PS3.3, 2024e)

saída = arredondar(255 × limitar((entrada − C) / W + 0,5))

[Demonstração] Fixem o centro em 108. Comparem larguras 256 e 32, depois desloquem o centro para 180. Os tons podem desaparecer mesmo que os dados de entrada sejam idênticos.

[Aguarde as hipóteses da turma] Aproxime o centro de 108 e estreite a janela. Depois leve o centro até 180. Como os tons podem voltar a coincidir?

[Após a tentativa] Enquanto os dois sinais estão no intervalo, uma largura menor amplia sua diferença. Quando ambos caem abaixo do limite inferior, a saída de ambos é zero. Se você recebeu só essa exportação, nenhuma nova janela recupera quais eram os dois valores.

Uma medida precisa pode estar na escala errada

Suponha espaçamento de 0,10 mm por amostra em um plano de teste. Uma faixa com oito amostras ocupa 0,8 mm nesse plano. Depois de reduzir cada eixo por quatro, ela ocupará cerca de duas amostras com espaçamento efetivo de 0,40 mm. Conservar 0,10 no cabeçalho da cópia produziria uma medida de 0,2 mm. Em uma projeção panorâmica ainda seria preciso discutir magnificação e distorção locais antes de traduzir essa medida para a anatomia.

Recorte, resolução e compressão

Um recorte pode retirar contexto sem modificar os pixels mantidos. Reduzir 480 colunas para 120 reúne informação de várias amostras. Ampliar novamente não restaura detalhes perdidos. O JPEG convencional com perdas altera a representação e pode introduzir artefatos de bloco. A qualidade escolhida no navegador não equivale a uma razão de compressão fixa.

O laboratório usa um padrão com traços e pares de linhas, sem anatomia real. Primeiro transforme só a janela. Depois reduza as dimensões. Por fim, compare duas qualidades de JPEG nas mesmas dimensões. A diferença média absoluta é a média das distâncias entre os tons dos pixels correspondentes. Uma diferença pequena no quadro inteiro pode ocultar uma mudança local relevante.

Quando a grade cria uma estrutura

Anote a sequência 0, 255, 0, 255, 0, 255. Uma redução que guarda uma coluna em cada par produz só zeros ou só 255 dependendo do ponto de partida. Uma média por par produz cinza uniforme. A primeira operação criou uma aparência que depende da fase de amostragem. A segunda removeu o padrão antes de reduzir. Ambas perderam a alternância.

Uma grade de passo 0,10 mm amostra dez vezes por milímetro. O limite teórico de Nyquist é cinco ciclos por milímetro. Com passo 0,40 passa a 1,25. Isso explica por que se filtra antes de subamostrar. É um limite ideal de amostragem. Ruído, resposta do detector e movimento também afetam o detalhe discernível. (Torralba, Isola e Freeman, 2024)

Operação isolada · Controle a manter · O que procurar

Janela · Matriz de entrada · Quantos valores foram saturados?

Redução · Campo de visão · Os pares de linhas continuam separados?

JPEG com perdas · Dimensões e janela · Há blocos ou oscilações junto à borda?

Recorte · Escala da matriz · O leitor ainda consegue seguir o trajeto?

Como uma média esconde um erro

Em uma matriz de 100 × 100, altere dez amostras de 0 para 200. A diferença absoluta média é 2.000/10.000 = 0,2 nível. Dentro da linha com as dez amostras afetadas o erro médio é 200 se a região analisada contiver apenas essas dez posições. Compare a região demarcada antes da transformação com o quadro inteiro. Escolher a região depois de ver o erro mudaria a pergunta.

Como documentar uma cópia

Preserve o original e atribua um identificador à cópia. Registre a origem, as dimensões antes e depois, o algoritmo de reamostragem, os parâmetros de janela e o formato de saída. Ao recortar, registre também a origem do recorte para transportar as coordenadas das máscaras. Use a mesma transformação geométrica para imagem e anotação, preservando os códigos das classes.

Uma revisão de escopo em Odontologia encontrou resultados diferentes conforme a tarefa e o formato estudados. Defina qual detalhe precisa sobreviver e compare leituras independentes em pares de versões. Não transforme a preferência visual por uma imagem mais contrastada em conclusão sobre desempenho diagnóstico.

Leitura crítica de um experimento de transmissão

Madlum e colegas estudaram vinte imagens interproximais de quarenta dentes posteriores em modelos experimentais. Variaram TIFF, BMP, PNG e JPEG e compararam arquivos sem transmissão e enviados por dois aplicativos. Cinco examinadores usaram uma escala de cinco pontos. A microtomografia forneceu a referência para cárie proximal. Nesse arranjo, as diferenças nas métricas estudadas não atingiram significância estatística para formato ou transmissão. (Madlum et al., 2021)

Uma revisão de escopo reuniu dezoito estudos de imagens intraorais, doze com periapicais e seis com interproximais. Dez abordaram cárie. Pergunte o que foi medido antes de citar a revisão em uma decisão sobre panorâmicas. Os leitores, a estrutura a ser examinada e a forma de produzir o arquivo determinam o alcance da comparação. (Miranda-Viana et al., 2024)

[Aguarde as hipóteses da turma] Isso demonstra que qualquer aplicativo preserva a avaliação de um canal mandibular por uma rede?

[Após a tentativa] A experiência avaliou leitores e outra tarefa. Um teste de equivalência exigiria definir uma margem aceitável e verificar se o intervalo do efeito cabe nela. Também seria preciso controlar versão do aplicativo, tamanho final e transformação recebida pela rede. Capacidade técnica de transmitir arquivos não confere autorização para compartilhar dados de saúde.

Entrega à Computação

Um ponto nas coordenadas de borda (300, 180), medido desde o canto superior esquerdo, passa por um recorte com origem (100, 60). No recorte fica em (200, 120). Ao reduzir pela metade, chega a (100, 60). Uma máscara categórica pede um método que preserve os identificadores, como o vizinho mais próximo. Verifique visualmente estruturas finas após a transformação. Declare se a biblioteca usa centros ou bordas de pixel.

## 55–85 min · Laboratório

Deixe a janela em 128 e 256. Reduza a largura da imagem de 480 para 120 pixels. Restaure a resolução e altere somente o JPEG. Observe as linhas de menor espaçamento.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Altere apenas a largura da janela. Restaure o valor e reduza a resolução. Pergunte se aumentar a janela agora recupera os traços. Compare o tamanho do JPEG sem mudar a resolução.

Uma pessoa controla a janela e outra anota o contraste local antes de revelar o tamanho do arquivo. Na segunda rodada troquem de operador. Quem usa leitor de tela pode comparar os valores registrados e indicar em que etapa o contraste entre traços vizinhos mais diminuiu.

## 85–110 min · Discussão e avaliação

A equipe recebe uma cópia de 120 pixels de largura e precisa saber se a compressão ou a reamostragem apagou um traço fino. Compare primeiro duas cópias de 480 pixels em qualidades diferentes e depois duas de dimensões diferentes na mesma qualidade. Explique quais condições devem ficar fixas.

A Radiologia define antes da comparação quais detalhes interessam. A Computação fornece o histórico de conversão e um par de versões alinhadas. Ambas documentam se o resultado vale para aquela tarefa e quais perguntas permaneceram abertas.

Prepare uma comparação pareada entre original e cópia. Especifique a tarefa e a margem antes do ensaio, sorteie a ordem, controle a memória da primeira leitura e use a mesma referência independente. Separe o estudo dos leitores do teste da rede congelada. Entregue a cadeia de transformações com uma coordenada conferida.

[Resultado esperado da oficina] Com centro 128 e largura 256 a janela didática preserva os tons de origem. A diferença residual em 480 pixels vem da codificação JPEG. Ao reduzir para 120, traços alternados de um pixel tendem a se misturar. O tamanho em bytes depende do navegador. Evite exigir um valor exato.

[Faça a votação antes de comentar cada resposta.]

1. O que acontece se uma estrutura foi totalmente removida por um recorte?

Aumentar o brilho a recupera / É preciso voltar à fonte / Salvar em PNG a reconstrói

[Gabarito] É preciso voltar à fonte. Nenhum ajuste de tons recupera pixels que estão fora da matriz.

2. Uma cópia tem diferença média pequena. Isso garante que um detalhe localizado permaneceu visível?

Sim, para imagens cinza / Sim, se o arquivo for maior / Não, o erro local pode se diluir

[Gabarito] Não, o erro local pode se diluir. A média global dá pouco peso a pequenas regiões. Avalie também o detalhe definido pela equipe.

3. Dois tons distintos viraram zero na exportação. Qual arquivo permite rever sua diferença?

O original anterior à janela / A cópia ampliada / Uma segunda compressão

[Gabarito] O original anterior à janela. O corte de valores fez duas entradas convergirem na mesma saída.

4. Uma marca em x = 300 sofre recorte com origem 100 e redução à metade. Onde fica na convenção de bordas?

150 / 100 / 200

[Gabarito] 100. Primeiro subtraia a origem, depois aplique a escala.

5. Qual conclusão o experimento de Madlum permite?

A transmissão é autorizada para qualquer exame / Toda rede preservará o desempenho / Não se detectou diferença nas condições avaliadas

[Gabarito] Não se detectou diferença nas condições avaliadas. A tarefa, os leitores e o desenho experimental delimitam a inferência.

## 110–120 min · Fechamento

Se duas equipes receberam arquivos diferentes, precisamos registrar essa diferença antes de interpretar a divergência. Guardem dois ensaios. A seguir, veremos como a perda de contexto afeta a resposta do leitor.

[Oriente a entrega de 30 minutos.]

Registre dois ensaios, alterando uma variável por vez. Informe tamanho, diferença média e efeito nos traços finos. Proponha um critério de aceitação que dependa da tarefa.

## Referências comentadas

DICOM PS3.3, 2024e · VOI LUT Module. NEMA, seção C.11.2.1.2. https://dicom.nema.org/medical/dicom/2024e/output/chtml/part03/sect_C.11.2.html — Definições de centro e largura de janela e funções de exibição.

Tejani et al., 2024 · Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update. Radiology: Artificial Intelligence 6, e240300. https://doi.org/10.1148/ryai.240300 — Itens 10–13 para preparo, 14–18 para referência, 19–21 para partições e 32–35 para testes e fluxo amostral.

Miranda-Viana et al., 2024 · Influence of the digital file format on radiographic diagnostic in dentistry: a scoping review. Brazilian Oral Research 38, e100. https://doi.org/10.1590/1807-3107bor-2024.vol38.0100 — Quais modalidades e tarefas foram de fato estudadas?

Torralba, Isola e Freeman, 2024 · Image Sampling and Aliasing. Foundations of Computer Vision, MIT Press, capítulo 20. https://visionbook.mit.edu/sampling_and_aliasing.html — Relacione padrões de frequência crescente com a grade usada para amostrar a imagem.

Madlum et al., 2021 · Influence of the file format and transmission app on the radiographic diagnosis of caries lesions. Oral Surgery, Oral Medicine, Oral Pathology and Oral Radiology 132, 448–455. https://doi.org/10.1016/j.oooo.2020.11.013 — Identifique a referência independente, os formatos e os dois coeficientes de concordância.

