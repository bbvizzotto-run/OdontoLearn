# Aula 05 — Como o modelo aprende com exemplos

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Vamos fazer uma aposta sobre o corte. Quem escolheria cinquenta? Alguém usaria quarenta? Antes de rodar a busca, contem quantos exemplos cada escolha erra.

Imagine um indicador sintético de nitidez, de zero a cem. Um especialista julgou se cada exemplo era adequado para uma tarefa. Vamos descobrir qual ponto de corte reproduz melhor essas decisões e o que acontece com exemplos novos.

Um único rótulo pode mudar a regra aprendida?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

O que ajustamos no treino

Chamamos de atributo a informação que entra no algoritmo. Aqui é um número. O rótulo é a decisão fornecida pelo leitor. A regra candidata prevê “adequado” quando o indicador é maior ou igual a um corte. A direção da comparação foi escolhida por quem desenvolveu o exercício. O valor do corte será aprendido.

Para cada corte inteiro entre 0 e 101, conte os desacordos com os rótulos de treino. Escolha o corte com menos erros. Em empate, use o menor. Com duas observações, 35 inadequada e 55 adequada, qualquer corte de 36 a 55 funciona. O algoritmo adota 36. Esse desempate também faz parte do método e pode alterar o resultado em dados novos.

Por que separar a validação

A validação permite comparar alternativas antes de assumir um compromisso. Se os erros forem muitos, inspecione as definições, a representatividade e os atributos. Não mude rótulos apenas para melhorar a pontuação. A alteração realizada aqui é uma experiência controlada para mostrar o efeito de uma divergência.

Um método muito flexível pode decorar particularidades do treino. É o sobreajuste. Um método muito restrito pode falhar até no treino. Se duas imagens têm o mesmo indicador e contexto muito diferente, talvez um número não represente a pergunta. O especialista pode indicar uma segunda informação, como a presença de toda a região necessária.

Um teste que não guia ajustes

Compare duas rodadas na validação e justifique a que deseja avaliar. Fixe a versão antes de abrir o teste. O laboratório trava os controles de treino ao revelar os exemplos finais. Recomeçar com o mesmo teste é uma repetição didática e não cria evidência independente.

Uma mudança de sensor pode alterar o indicador mesmo quando a tarefa continua igual. Para saber se o método se transfere, a equipe precisa testar outros cenários com critérios de referência comparáveis. A pequena amostra sintética não fornece um ponto de corte utilizável no atendimento.

## 40–80 min

Observe o corte inicial. Inverta a leitura de 45 no treino e compare os erros de validação. Reponha a leitura original, fixe a versão escolhida e só então revele o teste.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Inverta a resposta associada a quarenta e cinco. Escreva o corte anterior ao lado do novo. Pergunte quais casos da validação mudaram de classe e se o leitor tinha uma justificativa para a troca.

Registre a rodada inicial, altere só a resposta do indicador 45 e registre novamente. Descreva em voz alta qual linha da validação muda de previsão. Antes de abrir o teste, escreva qual versão adotaria e o motivo. Discuta se um indicador de nitidez basta quando o campo está cortado.

## 80–110 min

Um exemplo com indicador 45 foi reavaliado. O novo leitor acredita que a imagem é suficiente para uma tarefa simples, enquanto o primeiro usou uma tarefa mais exigente. A equipe está diante de uma leitura equivocada ou de duas definições diferentes do objetivo?

O profissional documenta o motivo de uma revisão. A Computação compara versões com o mesmo conjunto de validação e identifica as linhas afetadas. A equipe conserva o teste fechado até completar a escolha e registra qualquer uso anterior dos resultados.

[Resultado esperado] O corte inicial é 46, com um erro em seis na validação. A inversão em 45 leva o corte a 36 e inclui indevidamente o indicador 40. Agora há dois erros. Na versão inicial, o teste erra 44 e 66. Esses números dependem dos exemplos inventados.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

Qual informação o algoritmo ajusta no laboratório?

O ponto de corte / A finalidade do sistema / A definição clínica de qualidade

[Gabarito] O ponto de corte. A finalidade e o significado dos exemplos foram definidos antes do treino.

O teste ficou ruim. Você ajustou o modelo olhando esses erros. Como estimar de novo o desempenho de forma independente?

Repetir o mesmo teste / Coletar ou reservar outro teste independente / Excluir todos os erros antigos

[Gabarito] Coletar ou reservar outro teste independente. O primeiro conjunto já influenciou o desenvolvimento. Um novo teste preservado é necessário para uma avaliação independente.

## 110–120 min

Vamos congelar a decisão. Ao abrir o teste, aceitem o resultado como parte da análise. O próximo passo é entender o que muda quando entregamos a matriz inteira ao modelo.

[Oriente a tarefa de 30 minutos.]

Registre os dois cortes, as contagens de erro e o motivo da escolha. Explique por que olhar o teste a cada ajuste fragilizaria a conclusão.

