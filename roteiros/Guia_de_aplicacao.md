# Guia de aplicação das oficinas

Use as respostas como apoio à discussão após a tentativa independente. Os exercícios usam dados sintéticos. Os resultados de pesquisas estão identificados nos capítulos e nos roteiros.

## 01 — Do raciocínio clínico à IA

Ao terminar, você deverá conseguir escrever uma pergunta que possa ser testada, separar a entrada da referência e explicar por que um ganho na detecção pode mudar condutas de maneiras indesejadas.

Parta de 10% e pergunte quantas das fichas com D têm H. Passe para 50%. Destaquem o que permaneceu constante e por que a resposta mudou de 30,8% para 80%.

O primeiro grupo quer assinalar sobreposição aparente na panorâmica. O segundo quer estimar contato na tomografia. Entreguem às duas equipes o mesmo recorte fictício e perguntem quais rótulos elas podem produzir agora e quais exigiriam informação adicional.

Uma dupla descreve apenas o que vê no esquema. Outra escolhe a forma da saída sem ouvir o nome da tarefa. Troquem os papéis. Se alguém pedir uma máscara para responder “o campo está completo?”, pergunte se a máscara é o produto necessário ou uma etapa intermediária.

**Divisão de responsabilidades**

A Odontologia valida o significado da pergunta e os casos sem resposta. A Computação devolve uma amostra de entrada e saída. As duas áreas aceitam a tarefa quando conseguem apontar uma situação em que a ferramenta precisa se abster.

Divida a turma em dois grupos. Um recebe apenas os resultados da revisão sobre terceiros molares e o outro apenas os de Mertens. Em cinco minutos, cada grupo escreve uma conclusão permitida e uma extrapolação indevida. Troquem os textos, circulem a unidade de análise e identifiquem se o resultado mede um sinal de imagem ou a leitura profissional com apoio.

**Resultado para discussão**

A visibilidade depende de o recorte preservar o campo. Deslocar a faixa altera a relação projetada, sem recuperar uma região excluída. Uma caixa não informa os pixels do canal. Para responder à pergunta sobre contato na tomografia seria necessária a referência correspondente.

[Roteiro com leitura, gabarito e referências](aula-01.md)

## 02 — De um exame a um conjunto de dados

Ao terminar, você deverá montar um inventário auditável, localizar vazamentos mesmo com arquivos de nomes diferentes e propor um teste que responda à pergunta do serviço.

Sorteiem dois recortes e depois quatro, mantendo 80% no treino. A probabilidade de misturar uma pessoa sobe de 32% para 58,88%. Peça uma alternativa que elimine essa mistura.

O serviço entrega 50 panorâmicas de 40 pessoas. Cada imagem gera um lado direito, um esquerdo e uma cópia comprimida de cada lado. Quantas linhas aparecem na planilha? Se a pergunta for sobre pacientes, qual número deve permanecer no resumo? E se dois exames da mesma pessoa tiverem sido feitos em dias diferentes?

A primeira dupla separa as linhas por arquivo. A segunda procura a mesma pessoa em mais de uma coluna e inspeciona os aparelhos. Troquem apenas um código de pessoa por vez e anotem a primeira divisão que respeita os grupos. Discutam se ela permite avaliar o efeito do sensor.

**Divisão de responsabilidades**

A Radiologia descreve a origem, a população e os critérios de seleção. A Computação devolve contagens de pessoas, exames e regiões por conjunto, além da tabela entre sensor e rótulo. O grupo só prossegue quando identifica quem pode acessar cada versão.

Simulem uma reunião de recebimento da base. Entreguem um inventário com contagens antes e depois de cada exclusão, uma tabela por aparelho e rótulo e uma regra para os exames sem chave de grupo. O grupo revisor deve identificar qual população a avaliação representa e qual afirmação ainda seria prematura.

**Resultado para discussão**

Na situação discutida há 200 derivados de 50 exames e 40 pessoas. No laboratório, P01 e P03 vazam na partida. Uma divisão possível é P01 e P02 no treino, P03 e P04 na validação e P05 e P06 no teste. Ainda falta cruzar aparelho e classe.

[Roteiro com leitura, gabarito e referências](aula-02.md)

## 03 — O que muda quando tratamos uma imagem?

Ao final você deverá localizar onde um detalhe se perdeu, transportar uma marcação entre duas matrizes e desenhar um teste para descobrir se uma cópia ainda serve à tarefa.

Fixem o centro em 108. Comparem larguras 256 e 32, depois desloquem o centro para 180. Os tons podem desaparecer mesmo que os dados de entrada sejam idênticos.

A equipe recebe uma cópia de 120 pixels de largura e precisa saber se a compressão ou a reamostragem apagou um traço fino. Compare primeiro duas cópias de 480 pixels em qualidades diferentes e depois duas de dimensões diferentes na mesma qualidade. Explique quais condições devem ficar fixas.

Uma pessoa controla a janela e outra anota o contraste local antes de revelar o tamanho do arquivo. Na segunda rodada troquem de operador. Quem usa leitor de tela pode comparar os valores registrados e indicar em que etapa o contraste entre traços vizinhos mais diminuiu.

**Divisão de responsabilidades**

A Radiologia define antes da comparação quais detalhes interessam. A Computação fornece o histórico de conversão e um par de versões alinhadas. Ambas documentam se o resultado vale para aquela tarefa e quais perguntas permaneceram abertas.

Prepare uma comparação pareada entre original e cópia. Especifique a tarefa e a margem antes do ensaio, sorteie a ordem, controle a memória da primeira leitura e use a mesma referência independente. Separe o estudo dos leitores do teste da rede congelada. Entregue a cadeia de transformações com uma coordenada conferida.

**Resultado para discussão**

Com centro 128 e largura 256 a janela didática preserva os tons de origem. A diferença residual em 480 pixels vem da codificação JPEG. Ao reduzir para 120, traços alternados de um pixel tendem a se misturar. O tamanho em bytes depende do navegador. Evite exigir um valor exato.

[Roteiro com leitura, gabarito e referências](aula-03.md)

## 04 — Como especialistas produzem uma referência

Ao final, você deverá distinguir reprodutibilidade de validade, calcular o acordo além do esperado pelas frequências dos leitores e devolver uma divergência à equipe com justificativa verificável.

Peçam uma previsão do acordo bruto e do kappa em cada cenário. Comparem os pares positivos antes de comentar o sinal do coeficiente.

Um terceiro leitor discorda dos dois primeiros. Ele vê uma linha que os outros consideraram encoberta. O grupo deve votar, revisar o critério ou registrar que o exemplo não permite uma conclusão? Defina uma situação em que uma decisão por maioria esconderia o problema.

Cada participante responde sozinho. Compare primeiro a diferença entre “não” e “não avaliável”. Só depois discuta o toque de bordas. Se o grupo mudar a instrução, entregue a regra revisada a alguém que ainda não participou da conversa e peça outra leitura.

**Divisão de responsabilidades**

A Odontologia mantém o manual e registra a arbitragem. A Computação conserva leitura, versão e justificativa em campos separados. A equipe deve conseguir reconstituir as respostas que existiam antes do consenso.

Troquem os manuais sem explicação oral. Entreguem leituras iniciais, matriz de pares, lista de não avaliáveis e ata de uma divergência. A ata deve indicar o que mudou, quem revisará registros anteriores e qual série nova testará a revisão.

**Resultado para discussão**

Aplicando a regra desta oficina, a sequência é sim, não, não avaliável, revisão, não avaliável, sim. O leitor simulado diverge em S03 e S04. Há quatro acordos em seis, ou 66,7%. Concordar com o leitor simulado não é o objetivo da atividade.

[Roteiro com leitura, gabarito e referências](aula-04.md)

## 05 — Como o modelo aprende com exemplos

Ao final, você deverá treinar uma regra à mão, calcular a penalidade de um erro confiante e propor um experimento para verificar se vale a pena reaproveitar um modelo publicado.

Com referência positiva, alternem entre 0,99 e 0,01. Invertam a referência. Peçam uma explicação sobre o peso de um rótulo trocado.

Um exemplo com indicador 45 foi reavaliado. O novo leitor acredita que a imagem é suficiente para uma tarefa simples, enquanto o primeiro usou uma tarefa mais exigente. A equipe está diante de uma leitura equivocada ou de duas definições diferentes do objetivo?

Registre a rodada inicial, altere só a resposta do indicador 45 e registre novamente. Descreva em voz alta qual linha da validação muda de previsão. Antes de abrir o teste, escreva qual versão adotaria e o motivo. Discuta se um indicador de nitidez basta quando o campo está cortado.

**Divisão de responsabilidades**

O profissional documenta o motivo de uma revisão. A Computação compara versões com o mesmo conjunto de validação e identifica as linhas afetadas. A equipe conserva o teste fechado até completar a escolha e registra qualquer uso anterior dos resultados.

Proponha um piloto com quatro tamanhos crescentes de treino, sempre por paciente, três inicializações por tamanho e validação fixa. Entregue média e dispersão na validação, horas gastas por anotador e qual erro será investigado. Escolha uma estratégia antes de acessar o teste.

**Resultado para discussão**

O corte inicial é 46, com um erro em seis na validação. A inversão em 45 leva o corte a 36 e inclui indevidamente o indicador 40. Agora há dois erros. Na versão inicial, o teste erra 44 e 66. Esses números dependem dos exemplos inventados.

[Roteiro com leitura, gabarito e referências](aula-05.md)

## 06 — Redes neurais e contornos

Ao final, você deverá rastrear o caminho de um pixel em uma rede, calcular a perda de sobreposição causada por um deslocamento e interpretar um artigo de segmentação do canal mandibular em TCFC.

Comparem faixas de dois e dez pixels com o mesmo deslocamento de um pixel. O que precisaríamos conhecer para expressar o erro em milímetros?

Um método segmenta a maior parte do trajeto, mas omite a região central. Outro encurta uma extremidade pelo mesmo número de pixels. Imagine duas tarefas, medir área total e verificar continuidade. A mesma regra de avaliação é suficiente para as duas?

Faça o cálculo do filtro à mão. Use apenas os três pixels da direita e os três da esquerda. Depois compare o valor calculado ao painel. Com quatro colunas omitidas, mova o defeito entre a ponta e o centro. Desenhe a interrupção com palavras para um colega que não vê a tela.

**Divisão de responsabilidades**

A equipe clínica indica o trecho em que a falha teria maior consequência. A Computação retorna as máscaras, o Dice e uma medida complementar, como o número de componentes conectados. O grupo decide se a medida reflete a pergunta original.

Inspecione a falha móvel do laboratório. Acrescente à tabela de sobreposição o número de componentes conectados e a localização da interrupção. Decida com um radiologista qual trecho exige análise separada e como registrar uma extremidade sem referência confiável.

**Resultado para discussão**

O filtro vertical soma 180, 185 e 190 e subtrai 20, 30 e 40. A resposta é 465. Com quatro colunas omitidas sobram 80 de 100 pixels. O Dice é 160 sobre 180, cerca de 0,889. A falha central cria dois componentes.

[Roteiro com leitura, gabarito e referências](aula-06.md)

## 07 — O que os números do teste escondem

Ao final você deverá explicar por que a mesma sensibilidade produz filas diferentes, distinguir ordenação de calibração e defender um limiar com base nas consequências e na incerteza.

Testem os pesos um, nove e quinze. Em qual cenário a equipe ainda tem capacidade para revisar os alertas? Quem definiu a penalidade?

O serviço tem capacidade de revisar 150 alertas por mil exames. Em uma população com 10% de positivos, o limiar intermediário do aparelho A produz 180 alertas. Discuta o que se perde ao aumentar o limiar e quais outras decisões de organização seriam possíveis.

Uma dupla representa a fila de revisão. A outra, a equipe que investiga omissões. Cada uma escolhe um cenário e apresenta a opção usando contagens. Depois simulem uma população com 1% de positivos e expliquem por que a mesma taxa de falsos positivos passou a pesar mais nos alertas.

**Divisão de responsabilidades**

A Odontologia define o que exige revisão e quem acompanha as omissões. A Computação relata as quatro contagens por cenário e explica os denominadores. A decisão final exige avaliar o fluxo do serviço e o desempenho em dados independentes.

Prepare uma nota para a coordenação com duas opções de limiar, demanda estimada por turno, omissões, taxa de positivos no serviço e casos fora do escopo. Diga em que condições sua escolha mudaria e como verificaria isso sem ajustar no teste.

**Resultado para discussão**

No aparelho A com 10% e corte intermediário há 90 VP, 90 FP, 10 FN e 810 VN. No corte alto há 70 VP, zero FP, 30 FN e 900 VN. Com 1% e corte intermediário há 9 VP, 99 FP, 1 FN e 891 VN. Taxas perfeitas são apenas hipóteses da simulação.

[Roteiro com leitura, gabarito e referências](aula-07.md)

## 08 — Protocolo entre Odontologia e Computação

Ao final, a equipe deverá entregar um protocolo que outra dupla consiga executar, explicar como medir o efeito da assistência sobre leitores e justificar quando interromper um piloto.

Mantenham o total de acertos finais em 85. Comparem vinte correções e cinco erros novos com quinze correções e nenhum erro novo. Peçam o registro dos casos que pioraram.

O serviço devolve a ficha dizendo que “revisar a imagem” não explica o que fazer. Transforme a frase em uma ação verificável. Quem recupera a versão de origem? Quem confirma que o contexto agora é suficiente? O que o sistema deve devolver se a falha persistir?

Preencham uma primeira versão sem consultar o exemplo. Exportem a ficha e enviem pelo canal institucional para a dupla revisora. Ela aplica a regra a S03 e S04 e devolve as dúvidas. Só então comparem com o exemplo, preservem a primeira versão e escrevam a segunda.

**Divisão de responsabilidades**

O serviço avalia se a ficha ajuda no trabalho. A equipe de desenvolvimento demonstra uma correção reproduzível. Quem coordena registra os responsáveis e o prazo de revisão. Cada participante apresenta individualmente uma limitação que ainda exige evidência.

Apresentem a ficha v2 em quatro minutos. Outra dupla deve reproduzir S03, identificar uma inferência ainda proibida pelos dados e dizer quem interrompe o piloto. Entreguem também o registro da alteração, a análise das transições e uma pergunta ainda aberta à equipe parceira.

**Resultado para discussão**

Uma entrega aceitável separa dado ausente de resposta negativa, registra a mudança da regra, nomeia papéis e estabelece uma condição de interrupção. Não há uma ficha única. Um bom teste é obter de outro grupo a mesma decisão para um caso que não aparece entre os exemplos do manual.

[Roteiro com leitura, gabarito e referências](aula-08.md)

