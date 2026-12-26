# Aula 04 — Como especialistas produzem uma referência

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Quero duas decisões independentes. Leiam a regra e registrem cada resposta em silêncio. Se ficarem em dúvida, anotem qual palavra da definição precisaria ser mais precisa.

Dois profissionais observam o mesmo recorte. Um assinala ausência de sobreposição. O outro diz que falta parte do trajeto. Se anotarmos apenas um zero na planilha, a equipe de Computação nunca saberá que houve dúvida sobre a própria possibilidade de avaliar a região.

Quando “não vi” significa “não consigo avaliar”?

Ao final, você deverá distinguir reprodutibilidade de validade, calcular o acordo além do esperado pelas frequências dos leitores e devolver uma divergência à equipe com justificativa verificável.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

Um manual que caiba em uma página

Defina primeiro a unidade, as estruturas necessárias e a condição mínima de qualidade. Neste exercício fictício, marque “sim” se as projeções se cruzam ou compartilham área visível. Marque “não” se há separação visível em toda a região de interesse. Se o campo estiver incompleto ou o limite for indistinguível, use “não avaliável”. Um toque de bordas sem área comum deve ir para revisão.

Não confunda uma resposta não preenchida com uma avaliação impossível. A primeira é uma pendência de preenchimento. A segunda informa algo sobre a imagem e pode motivar nova revisão. Documente o motivo e o que fazer com essas linhas. Excluí-las silenciosamente pode tornar o conjunto artificialmente fácil.

Construa um manual que sobreviva à troca de turno

Comece com dois desenhos de bordas quase tangentes. Peça que duas pessoas descrevam, sem usar as palavras sim e não, o que conseguem observar. Uma pode seguir a cortical inteira e interpretar um cruzamento. Outra pode ter completado mentalmente o trajeto interrompido. Transformar essa diferença diretamente em um voto apaga a causa da divergência.

Uma regra operacional de treinamento pode começar pela pergunta “o trecho que precisamos comparar está inteiramente dentro do campo?”. Se a resposta for negativa, registre a limitação e interrompa a classificação de sobreposição. Se positiva, pergunte se os limites são discerníveis. Só então aplique o critério geométrico do exercício. Uma dúvida residual vai à revisão com o motivo. Guarde separadamente a observação e o destino administrativo do caso.

Código fictício · Evidência registrada · Destino

S01 · Há área comum visível · Presente

S02 · Há intervalo visível em todo o trecho · Ausente

S03 · O recorte termina antes da região · Não avaliável por campo

S04 · Os traços parecem tangentes · Revisar o critério de contato

S05 · Formulário sem resposta · Cobrar preenchimento

Essa tabela exemplifica um manual fictício independente da ordem dos cartões do laboratório. Escolha exemplos próximos da fronteira, inclua a regra que falhou e um contraexemplo. Reserve uma série ainda não discutida para medir a reprodutibilidade depois da calibração. A lista CLAIM solicita a definição da referência, a qualificação dos anotadores e a maneira de medir e resolver variabilidade. (Tejani et al., 2024)

Leituras independentes

Cada leitor registra sua observação sem conhecer a previsão do modelo nem a anotação do colega. Depois compare as respostas caso a caso. A concordância bruta é o número de coincidências dividido pelo número de pares completos. Cinco coincidências em seis pares correspondem a 83,3%. Isso não mede acurácia, pois nenhum dos leitores é tomado como verdade.

Se quase todos os exemplos forem negativos, responder sempre “não” pode gerar alta concordância. Inspecione quais categorias são confundidas. Em estudos maiores, estatísticas que consideram o acordo esperado ao acaso podem complementar a tabela. Seis exemplos servem aqui para discussão, sem sustentar inferência clínica.

Decomponha as coincidências

Considere cem pares completos e duas categorias nominais. Quarenta e cinco pares são positivos para ambos, 45 negativos para ambos e os outros dez se dividem igualmente nas duas direções. A frequência de respostas positivas de cada leitor é 50%. Se combinássemos respostas independentes com essas margens, esperaríamos 0,5 × 0,5 de positivos em comum e mais 0,5 × 0,5 de negativos em comum. O acordo observado é 0,90 e o esperado pelo modelo de independência é 0,50. (Hallgren, 2012)

κ de Cohen = (acordo observado − acordo esperado) / (1 − acordo esperado)

O excedente observado é 0,40 e o espaço para melhorar sobre o esperado é 0,50. O quociente é 0,80. Faça agora uma mudança na composição da série, preservando o número de desacordos. Use o exemplo raro abaixo e observe para onde foram as coincidências positivas.

[Demonstração] Peçam uma previsão do acordo bruto e do kappa em cada cenário. Comparem os pares positivos antes de comentar o sinal do coeficiente.

[Aguarde as hipóteses da turma] Por que o segundo cenário produz κ negativo mesmo com 90% de coincidências?

[Após a tentativa] Cada leitor marcou só cinco positivos em cem e nenhum par positivo coincidiu. O acordo esperado é 0,05² + 0,95² = 0,905. O observado fica ligeiramente abaixo dele. O resultado de aproximadamente −0,053 convida a examinar as margens e os casos raros. Não prova que os leitores discordem deliberadamente.

Escolha a análise pela escala

Para dois leitores e categorias nominais, o exemplo usa kappa simples. Em uma escala ordenada, discordar entre categorias vizinhas pode ter outro significado que discordar entre extremos. Um kappa ponderado exige declarar os pesos. Para uma medida contínua em milímetros, avalie diferenças em unidades físicas e escolha o modelo de concordância apropriado. Uma correlação perfeita ainda seria possível se um leitor somasse sempre dois milímetros. (Hallgren, 2012)

Se os mesmos indivíduos fornecerem vários dentes, os pares podem ser dependentes. Para discutir incerteza, peça ao estatístico que preserve o agrupamento por indivíduo. Apresente também a tabela completa e quantos casos ficaram sem leitura. Uma turma que decide analisar só os avaliáveis precisa mostrar quantos cada leitor considerou impossíveis de avaliar.

Como resolver uma divergência

O grupo volta à definição, registra a causa e decide se deve ajustar a instrução ou pedir uma terceira leitura. Para uma tarefa de aparência radiográfica, um consenso documentado pode ser uma referência útil. Uma pergunta sobre a presença efetiva de doença pode precisar de evidência independente e um desenho diferente.

Se a regra for modificada, identifique quais casos antigos precisam de revisão. Preserve as duas respostas originais, a versão do manual, a decisão posterior e a justificativa. Esse histórico permite distinguir uma mudança na imagem de uma mudança na forma de interpretá-la.

O que muda quando o examinador é o mesmo?

No estudo de Madlum sobre cárie proximal, o kappa intraexaminador informado foi 0,742 e o interexaminador foi 0,475. Na primeira comparação a pergunta é se a pessoa reproduz a própria decisão. Na segunda é se outra pessoa chega à mesma conclusão. Para avaliar acerto, o estudo dispôs de uma terceira informação, a microtomografia. Os dois coeficientes por si sós não informam quantas lesões foram detectadas. (Madlum et al., 2021)

Quando os dois leitores erram juntos

Imagine dois leitores treinados com o mesmo exemplo incorreto. Ambos marcam sobreposição projetada como contato anatômico em todos os casos. A concordância pode ser alta e o alvo continuar mal definido. Uma referência tomográfica responde à pergunta sobre contato observado na TCFC. Para avaliar um desfecho neurossensorial, precisamos de seguimento. Se apenas os casos suspeitos tiverem confirmação, o subconjunto verificado pode representar um espectro diferente do conjunto que se deseja estudar. Registre o motivo da disponibilidade da referência e a quantidade sem confirmação. (Othman e Alolayan, 2026) (Tejani et al., 2024)

[Aguarde as hipóteses da turma] Um terceiro avaliador sempre resolve a dúvida?

[Após a tentativa] Se o limite saiu do recorte, votar não o traz de volta. Registre a limitação técnica e peça revisão da origem quando cabível. Quando há informação e duas interpretações defensáveis, preserve o desacordo, aplique a regra de arbitragem e documente qual evidência fundamentou a decisão.

## 55–85 min · Laboratório

Anote os seis casos antes de revelar o segundo leitor simulado. Compare as respostas e selecione uma divergência para explicar. Se houver acordo completo, teste uma definição alternativa.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Revele o segundo leitor somente depois das seis respostas. Escolha S03 e pergunte se o problema está na anatomia ou na informação disponível no recorte. Peça uma revisão da regra em uma frase.

Cada participante responde sozinho. Compare primeiro a diferença entre “não” e “não avaliável”. Só depois discuta o toque de bordas. Se o grupo mudar a instrução, entregue a regra revisada a alguém que ainda não participou da conversa e peça outra leitura.

## 85–110 min · Discussão e avaliação

Um terceiro leitor discorda dos dois primeiros. Ele vê uma linha que os outros consideraram encoberta. O grupo deve votar, revisar o critério ou registrar que o exemplo não permite uma conclusão? Defina uma situação em que uma decisão por maioria esconderia o problema.

A Odontologia mantém o manual e registra a arbitragem. A Computação conserva leitura, versão e justificativa em campos separados. A equipe deve conseguir reconstituir as respostas que existiam antes do consenso.

Troquem os manuais sem explicação oral. Entreguem leituras iniciais, matriz de pares, lista de não avaliáveis e ata de uma divergência. A ata deve indicar o que mudou, quem revisará registros anteriores e qual série nova testará a revisão.

[Resultado esperado da oficina] Aplicando a regra desta oficina, a sequência é sim, não, não avaliável, revisão, não avaliável, sim. O leitor simulado diverge em S03 e S04. Há quatro acordos em seis, ou 66,7%. Concordar com o leitor simulado não é o objetivo da atividade.

[Faça a votação antes de comentar cada resposta.]

1. Os leitores concordaram em cinco dos seis exemplos. O que podemos afirmar?

A concordância bruta foi de 83,3% / A sensibilidade foi de 83,3% / Cinco referências são verdadeiras

[Gabarito] A concordância bruta foi de 83,3%. A concordância compara duas leituras. Para medir sensibilidade, é preciso definir uma referência positiva.

2. Como registrar uma região cortada que impede aplicar o critério?

Como negativa / Como positiva por segurança / Como não avaliável, indicando a causa

[Gabarito] Como não avaliável, indicando a causa. Separar a ausência de um achado da falta de informação torna a revisão possível.

3. Dois leitores disseram sempre ausente. Qual é o kappa simples?

Um / Zero / Indefinido

[Gabarito] Indefinido. O acordo esperado é um e o denominador é zero.

4. Como avaliar a estabilidade do próprio leitor?

Reapresentar casos em ordem diferente após intervalo planejado / Comparar o leitor com o algoritmo / Pedir consenso imediato

[Gabarito] Reapresentar casos em ordem diferente após intervalo planejado. A repetição independente permite estimar concordância intraexaminador.

5. Ambos concordam que as projeções se cruzam. Isso comprova contato tridimensional?

Sim, pois há maioria / Ainda é preciso uma referência apropriada para contato / Sim, se κ superar 0,8

[Gabarito] Ainda é preciso uma referência apropriada para contato. A definição do alvo antecede a escolha da estatística.

## 110–120 min · Fechamento

Mesmo uma concordância perfeita não prova que os dois acertaram. Guardem as versões e as discordâncias. Na próxima aula vamos observar o efeito de uma única mudança de rótulo no treinamento.

[Oriente a entrega de 30 minutos.]

Escreva a versão 2 de uma regra. Inclua um exemplo positivo, um negativo e uma condição não avaliável. Descreva quem decide um impasse e quais linhas devem ser revistas.

## Referências comentadas

Tejani et al., 2024 · Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update. Radiology: Artificial Intelligence 6, e240300. https://doi.org/10.1148/ryai.240300 — Itens 10–13 para preparo, 14–18 para referência, 19–21 para partições e 32–35 para testes e fluxo amostral.

Hallgren, 2012 · Computing Inter-Rater Reliability for Observational Data: An Overview and Tutorial. Tutorials in Quantitative Methods for Psychology 8, 23–34. https://doi.org/10.20982/tqmp.08.1.p023 — Seção sobre kappa para categorias nominais e o papel das marginais.

Othman e Alolayan, 2026 · Diagnostic Accuracy of Panoramic Radiographic Signs for Predicting Inferior Alveolar Nerve Injury Following Mandibular Third Molar Surgery: A Systematic Review and Meta-Analysis. Journal of Clinical Medicine 15, 8315. https://doi.org/10.3390/jcm15218315 — Separe os desfechos e identifique quais estudos forneceram tabelas para estimar o desempenho dos sinais panorâmicos.

Madlum et al., 2021 · Influence of the file format and transmission app on the radiographic diagnosis of caries lesions. Oral Surgery, Oral Medicine, Oral Pathology and Oral Radiology 132, 448–455. https://doi.org/10.1016/j.oooo.2020.11.013 — Identifique a referência independente, os formatos e os dois coeficientes de concordância.

