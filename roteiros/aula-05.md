# Aula 05 — Como o modelo aprende com exemplos

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Vamos fazer uma aposta sobre o corte. Quem escolheria cinquenta? Alguém usaria quarenta? Antes de rodar a busca, contem quantos exemplos cada escolha erra.

Imagine um indicador sintético de nitidez, de zero a cem. Um especialista julgou se cada exemplo era adequado para uma tarefa. Vamos descobrir qual ponto de corte reproduz melhor essas decisões e o que acontece com exemplos novos.

Um único rótulo pode mudar a regra aprendida?

Ao final, você deverá treinar uma regra à mão, calcular a penalidade de um erro confiante e propor um experimento para verificar se vale a pena reaproveitar um modelo publicado.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

O que ajustamos no treino

Chamamos de atributo a informação que entra no algoritmo. Aqui é um número. O rótulo é a decisão fornecida pelo leitor. A regra candidata prevê “adequado” quando o indicador é maior ou igual a um corte. A direção da comparação foi escolhida por quem desenvolveu o exercício. O valor do corte será aprendido.

Para cada corte inteiro entre 0 e 101, conte os desacordos com os rótulos de treino. Escolha o corte com menos erros. Em empate, use o menor. Com duas observações, 35 inadequada e 55 adequada, qualquer corte de 36 a 55 funciona. O algoritmo adota 36. Esse desempate também faz parte do método e pode alterar o resultado em dados novos.

O que significa aprender uma regra?

Tome quatro observações fictícias de nitidez. Os indicadores 25 e 45 receberam o rótulo zero. Os de 55 e 75 receberam um. Antes de calcular, desenhe uma reta de zero a cem e posicione os quatro exemplos. Passe uma régua da esquerda para a direita. Toda vez que ultrapassar um exemplo, a classe prevista para ele muda. Entre dois valores consecutivos, a contagem de erros de treino pode permanecer constante.

Corte · Previsões em 25, 45, 55, 75 · Erros · Fração errada

26 · 0, 1, 1, 1 · 1 · 25%

46 · 0, 0, 1, 1 · 0 · 0%

55 · 0, 0, 1, 1 · 0 · 0%

56 · 0, 0, 0, 1 · 1 · 25%

[Aguarde as hipóteses da turma] Os cortes 46 e 55 são intercambiáveis?

[Após a tentativa] Eles reproduzem igualmente os quatro rótulos. Um novo caso com indicador 50 seria aceito pelo primeiro e rejeitado pelo segundo. A região sem observações é justamente aquela em que o laboratório precisa de exemplos próximos da fronteira.

Por que penalizar confiança excessiva?

Agora troque o corte rígido por uma saída entre zero e um. A regressão logística calcula primeiro z = w × x + b. A função sigmoide transforma esse valor em p = 1 / (1 + exp(−z)). O parâmetro w controla a inclinação e b desloca a curva. Para ajustar os parâmetros, podemos minimizar a média das perdas abaixo, usando logaritmo natural e y igual a zero ou um. (Google, Machine Learning Crash Course)

perda = − y ln(p) − (1 − y) ln(1 − p)

[Demonstração] Com referência positiva, alternem entre 0,99 e 0,01. Invertam a referência. Peçam uma explicação sobre o peso de um rótulo trocado.

Para um positivo, prever 0,6 ou 0,9 pode gerar o mesmo acerto no corte 0,5. As perdas correspondentes são aproximadamente 0,511 e 0,105. Prever 0,01 para esse mesmo caso custa 4,605. Assim, um rótulo trocado em uma amostra que a rede considera óbvia merece inspeção. Também pode ser um caso genuinamente raro.

Uma atualização de ponta a ponta

Use x = 1, y = 1, w = 0 e mantenha b em zero. Começamos em p = 0,5. Para essa combinação de sigmoide e perda, a derivada em relação a w é (p − y)x, aqui −0,5. Com passo 0,4, subtraímos 0,4 × (−0,5) do peso. O novo w vale 0,2. A previsão sobe para aproximadamente 0,550 e a perda cai de 0,693 para 0,598. Em um lote, exemplos diferentes podem puxar o mesmo peso em direções opostas. (Jurafsky e Martin, 2024)

Por que separar a validação

A validação permite comparar alternativas antes de assumir um compromisso. Se os erros forem muitos, inspecione as definições, a representatividade e os atributos. Não mude rótulos apenas para melhorar a pontuação. A alteração realizada aqui é uma experiência controlada para mostrar o efeito de uma divergência.

Um método muito flexível pode decorar particularidades do treino. É o sobreajuste. Um método muito restrito pode falhar até no treino. Se duas imagens têm o mesmo indicador e contexto muito diferente, talvez um número não represente a pergunta. O especialista pode indicar uma segunda informação, como a presença de toda a região necessária.

Leia a curva antes de pedir mais imagens

Uma época é uma passagem pelo conjunto de treinamento. Considere médias de perda fictícias calculadas ao fim de três épocas selecionadas, sempre nas mesmas partições e com a mesma definição de perda.

Época · Treino · Validação · Decisão a discutir

1 · 0,65 · 0,67 · Guardar como ponto inicial

8 · 0,26 · 0,34 · Melhor validação entre as três

20 · 0,08 · 0,49 · Investigar perda de generalização

O treino melhora até o fim. A validação piora após a época oito na tabela. Se a regra prévia era guardar a menor perda de validação observada, a candidata é a versão oito. Repetir centenas de escolhas sobre o mesmo conjunto pode tornar a estimativa de validação otimista. Preserve uma avaliação final separada. (Tejani et al., 2024)

O que pedir ao autor de um artigo que obteve 40%?

Primeiro esclareça a métrica. Acurácia por exame e precisão média em detecção usam critérios diferentes. Peça descrição das classes, proporções, partições por pessoa, pré-processamento, pesos disponíveis, licença e código de avaliação. O nome da arquitetura especifica a família de operações. Os parâmetros ajustados representam uma realização dessa arquitetura.

[Aguarde as hipóteses da turma] É possível avançar se o grupo não liberar os pesos?

[Após a tentativa] Com descrição suficiente e dados autorizados é possível treinar uma implementação independente. Declare diferenças. Se há pesos licenciados, compare inicialização aleatória, rede pré-treinada com extrator congelado e ajuste parcial. Use as mesmas divisões por paciente e um orçamento comparável. Não some percentuais de experiências independentes.

Um teste que não guia ajustes

Compare duas rodadas na validação e justifique a que deseja avaliar. Fixe a versão antes de abrir o teste. O laboratório trava os controles de treino ao revelar os exemplos finais. Recomeçar com o mesmo teste é uma repetição didática e não cria evidência independente.

Uma mudança de sensor pode alterar o indicador mesmo quando a tarefa continua igual. Para saber se o método se transfere, a equipe precisa testar outros cenários com critérios de referência comparáveis. A pequena amostra sintética não fornece um ponto de corte utilizável no atendimento.

Quanto vale anotar mais um lote?

Schwendicke e colegas variaram a fração de dados de treino entre 10%, 25%, 50% e 100% em um estudo de detecção de cárie com 29.011 dentes em radiografias interproximais. O maior ganho de acurácia ocorreu na passagem de 10% para 25%. O trabalho também usou simulação econômica. Os desfechos projetados de retenção dental dependem das hipóteses dessa simulação. (Schwendicke et al., 2022)

Isso sugere uma pergunta de orçamento. Se a curva local estabilizar no aparelho A enquanto o aparelho B continuar ruim, qual a utilidade de repetir apenas exames de A? O resultado multicêntrico sobre lesões apicais da aula 2 motiva separar curvas por origem. Mais exemplos de um mesmo padrão podem deixar uma lacuna de cobertura intacta. (Krois et al., 2021)

## 55–85 min · Laboratório

Observe o corte inicial. Inverta a leitura de 45 no treino e compare os erros de validação. Reponha a leitura original, fixe a versão escolhida e só então revele o teste.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Inverta a resposta associada a quarenta e cinco. Escreva o corte anterior ao lado do novo. Pergunte quais casos da validação mudaram de classe e se o leitor tinha uma justificativa para a troca.

Registre a rodada inicial, altere só a resposta do indicador 45 e registre novamente. Descreva em voz alta qual linha da validação muda de previsão. Antes de abrir o teste, escreva qual versão adotaria e o motivo. Discuta se um indicador de nitidez basta quando o campo está cortado.

## 85–110 min · Discussão e avaliação

Um exemplo com indicador 45 foi reavaliado. O novo leitor acredita que a imagem é suficiente para uma tarefa simples, enquanto o primeiro usou uma tarefa mais exigente. A equipe está diante de uma leitura equivocada ou de duas definições diferentes do objetivo?

O profissional documenta o motivo de uma revisão. A Computação compara versões com o mesmo conjunto de validação e identifica as linhas afetadas. A equipe conserva o teste fechado até completar a escolha e registra qualquer uso anterior dos resultados.

Proponha um piloto com quatro tamanhos crescentes de treino, sempre por paciente, três inicializações por tamanho e validação fixa. Entregue média e dispersão na validação, horas gastas por anotador e qual erro será investigado. Escolha uma estratégia antes de acessar o teste.

[Resultado esperado da oficina] O corte inicial é 46, com um erro em seis na validação. A inversão em 45 leva o corte a 36 e inclui indevidamente o indicador 40. Agora há dois erros. Na versão inicial, o teste erra 44 e 66. Esses números dependem dos exemplos inventados.

[Faça a votação antes de comentar cada resposta.]

1. Qual informação o algoritmo ajusta no laboratório?

O ponto de corte / A finalidade do sistema / A definição clínica de qualidade

[Gabarito] O ponto de corte. A finalidade e o significado dos exemplos foram definidos antes do treino.

2. O teste ficou ruim. Você ajustou o modelo olhando esses erros. Como estimar de novo o desempenho de forma independente?

Repetir o mesmo teste / Coletar ou reservar outro teste independente / Excluir todos os erros antigos

[Gabarito] Coletar ou reservar outro teste independente. O primeiro conjunto já influenciou o desenvolvimento. Um novo teste preservado é necessário para uma avaliação independente.

3. Um exemplo positivo recebeu p = 0,01. Qual a perda aproximada?

0,01 / 0,693 / 4,605

[Gabarito] 4,605. Para y igual a um resta −ln(0,01).

4. O treino melhora, mas a validação piora. Qual a primeira ação defensável?

Examinar curvas, partições e a regra de parada / Mudar rótulos de validação até melhorar / Selecionar pela pontuação no teste

[Gabarito] Examinar curvas, partições e a regra de parada. Investigue sobreajuste e diferenças de distribuição sem usar o teste para ajustar.

5. O que é reutilizado ao iniciar com pesos de outra tarefa?

Os pacientes daquele estudo / Os parâmetros aprendidos compatíveis / A acurácia original como ponto de partida garantido

[Gabarito] Os parâmetros aprendidos compatíveis. A transferência fornece uma inicialização cujo benefício exige comparação.

## 110–120 min · Fechamento

Vamos congelar a decisão. Ao abrir o teste, aceitem o resultado como parte da análise. O próximo passo é entender o que muda quando entregamos a matriz inteira ao modelo.

[Oriente a entrega de 30 minutos.]

Registre os dois cortes, as contagens de erro e o motivo da escolha. Explique por que olhar o teste a cada ajuste fragilizaria a conclusão.

## Referências comentadas

Lee et al., 2022 · A No-Math Primer on the Principles of Machine Learning for Radiologists. Seminars in Ultrasound, CT and MRI 43, 133–141. https://doi.org/10.1053/j.sult.2022.02.002 — Vocabulário de aprendizagem de máquina para quem trabalha com imagens.

Google, Machine Learning Crash Course · Logistic regression: Loss and regularization. Material de formação em aprendizagem de máquina. https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization — Como a perda logarítmica penaliza erros cometidos com confiança.

Jurafsky e Martin, 2024 · Logistic Regression. Speech and Language Processing, versão de fevereiro de 2024, capítulo 5. https://web.stanford.edu/~jurafsky/slp3/ed3bookfeb3_2024.pdf#page=104 — Derivação do gradiente da perda em relação a cada peso.

Tejani et al., 2024 · Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update. Radiology: Artificial Intelligence 6, e240300. https://doi.org/10.1148/ryai.240300 — Itens 10–13 para preparo, 14–18 para referência, 19–21 para partições e 32–35 para testes e fluxo amostral.

Schwendicke et al., 2022 · Artificial Intelligence for Caries Detection: Value of Data and Information. Journal of Dental Research 101, 1350–1356. https://doi.org/10.1177/00220345221113756 — Diferencie os desempenhos medidos com frações do treino das projeções econômicas.

Krois et al., 2021 · Generalizability of deep learning models for dental image analysis. Scientific Reports 11, 6102. https://doi.org/10.1038/s41598-021-85454-5 — Compare os dois centros e as tentativas de reduzir a diferença de desempenho.

