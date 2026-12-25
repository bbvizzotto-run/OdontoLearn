# Aula 03 — O que muda quando tratamos uma imagem?

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Vamos seguir a linha mais fina do padrão. Em qual trecho ela parece começar e terminar? Antes de mexer em qualquer controle, escolham o detalhe que vocês se comprometem a observar.

Uma colega enxerga uma linha fina no arquivo de origem. Na cópia recebida pela equipe de desenvolvimento, a linha parece interrompida. Antes de discutir a anatomia, precisamos reproduzir a transformação e localizar o passo em que as versões se afastaram.

A linha sumiu na aquisição ou na cópia?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

Da matriz à tela

Uma imagem em tons de cinza pode ser vista como uma matriz de números. Em oito bits sem sinal, há 256 códigos, de 0 a 255. A imagem de origem pode ter mais níveis. Dimensões em pixels descrevem quantas amostras foram armazenadas. Para transformar uma distância em pixels em medida física, é preciso conhecer escala, geometria e condições de aquisição pertinentes.

A janela define quais intensidades vão ocupar a faixa exibida. Seu centro desloca essa faixa e a largura controla o intervalo. Uma janela estreita amplia diferenças dentro dela e pode tornar dois valores fora dela igualmente brancos ou pretos. Mudar a visualização preservando a matriz de origem é diferente de exportar definitivamente a tela ajustada.

Recorte, resolução e compressão

Um recorte pode retirar contexto sem modificar os pixels mantidos. Reduzir 480 colunas para 120 reúne informação de várias amostras. Ampliar novamente não restaura detalhes perdidos. O JPEG convencional com perdas altera a representação e pode introduzir artefatos de bloco. A qualidade escolhida no navegador não equivale a uma razão de compressão fixa.

O laboratório usa um padrão com traços e pares de linhas, sem anatomia real. Primeiro transforme só a janela. Depois reduza as dimensões. Por fim, compare duas qualidades de JPEG nas mesmas dimensões. A diferença média absoluta é a média das distâncias entre os tons dos pixels correspondentes. Uma diferença pequena no quadro inteiro pode ocultar uma mudança local relevante.

Como documentar uma cópia

Preserve o original e atribua um identificador à cópia. Registre a origem, as dimensões antes e depois, o algoritmo de reamostragem, os parâmetros de janela e o formato de saída. Ao recortar, registre também a origem do recorte para transportar as coordenadas das máscaras. Use a mesma transformação geométrica para imagem e anotação, preservando os códigos das classes.

Uma revisão de escopo em Odontologia encontrou resultados diferentes conforme a tarefa e o formato estudados. Defina qual detalhe precisa sobreviver e compare leituras independentes em pares de versões. Não transforme a preferência visual por uma imagem mais contrastada em conclusão sobre desempenho diagnóstico.

## 40–80 min

Deixe a janela em 128 e 256. Reduza a largura da imagem de 480 para 120 pixels. Restaure a resolução e altere somente o JPEG. Observe as linhas de menor espaçamento.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Altere apenas a largura da janela. Restaure o valor e reduza a resolução. Pergunte se aumentar a janela agora recupera os traços. Compare o tamanho do JPEG sem mudar a resolução.

Uma pessoa controla a janela e outra anota o contraste local antes de revelar o tamanho do arquivo. Na segunda rodada troquem de operador. Quem usa leitor de tela pode comparar os valores registrados e indicar em que etapa o contraste entre traços vizinhos mais diminuiu.

## 80–110 min

A equipe recebe uma cópia de 120 pixels de largura e precisa saber se a compressão ou a reamostragem apagou um traço fino. Compare primeiro duas cópias de 480 pixels em qualidades diferentes e depois duas de dimensões diferentes na mesma qualidade. Explique quais condições devem ficar fixas.

A Radiologia define antes da comparação quais detalhes interessam. A Computação fornece o histórico de conversão e um par de versões alinhadas. Ambas documentam se o resultado vale para aquela tarefa e quais perguntas permaneceram abertas.

[Resultado esperado] Com centro 128 e largura 256 a janela didática preserva os tons de origem. A diferença residual em 480 pixels vem da codificação JPEG. Ao reduzir para 120, traços alternados de um pixel tendem a se misturar. O tamanho em bytes depende do navegador. Evite exigir um valor exato.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

O que acontece se uma estrutura foi totalmente removida por um recorte?

Aumentar o brilho a recupera / É preciso voltar à fonte / Salvar em PNG a reconstrói

[Gabarito] É preciso voltar à fonte. Nenhum ajuste de tons recupera pixels que estão fora da matriz.

Uma cópia tem diferença média pequena. Isso garante que um detalhe localizado permaneceu visível?

Sim, para imagens cinza / Sim, se o arquivo for maior / Não, o erro local pode se diluir

[Gabarito] Não, o erro local pode se diluir. A média global dá pouco peso a pequenas regiões. Avalie também o detalhe definido pela equipe.

## 110–120 min

Se duas equipes receberam arquivos diferentes, precisamos registrar essa diferença antes de interpretar a divergência. Guardem dois ensaios. A seguir, veremos como a perda de contexto afeta a resposta do leitor.

[Oriente a tarefa de 30 minutos.]

Registre dois ensaios, alterando uma variável por vez. Informe tamanho, diferença média e efeito nos traços finos. Proponha um critério de aceitação que dependa da tarefa.

