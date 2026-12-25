# Aula 08 — Protocolo entre Odontologia e Computação

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Distribuam a ficha sem explicá-la. A pessoa que escreveu precisa resistir à tentação de completar a instrução em voz alta. Anotem a primeira pergunta que o grupo leitor fizer.

Uma equipe escreve “retirar imagens ruins”. Outra elimina todas as imagens difíceis. Ao avaliar o resultado, o grupo percebe que os casos mais importantes desapareceram. A última oficina transforma decisões vagas em instruções verificáveis.

Outra equipe consegue repetir a sua decisão?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

O pacote mínimo para trabalhar juntos

Comece por uma ficha de tarefa com usuário, decisão apoiada, unidade, exclusões e condição de interrupção. Adicione um dicionário de dados com nome do campo, tipo, valores permitidos e significado da ausência. Junte exemplos de fronteira, uma tabela de erros e um registro de versões. O pacote didático usa apenas identificadores fictícios.

Uma boa pergunta para a Radiologia é “em que situação duas respostas diferentes seriam justificáveis?”. Uma boa pergunta para a Computação é “mostre em qual transformação a região deixou de aparecer”. Um arquivo de exemplo com o resultado esperado costuma esclarecer o que uma reunião deixou implícito.

Teste de reprodução cruzada

O grupo A entrega a versão 1 ao grupo B. Sem conversar, B aplica as regras aos seis casos da aula 4. A compara as respostas, separando divergência de interpretação, falha técnica e informação ausente. Os grupos discutem apenas depois dessa etapa. Um terceiro leitor pode arbitrar uma dúvida de interpretação quando houver evidência suficiente.

Registre uma decisão completa. “S03 foi classificado como ausente na v1. O recorte não continha a região necessária. Na v2 registramos não avaliável e pedimos revisão do recorte. A Computação localizará derivados afetados. A Radiologia verificará a nova versão.” A alteração fica associada aos exemplos que precisam ser revistos.

Que evidência ainda falta?

Um resultado em dados retrospectivos não mostra como o sistema afeta o trabalho de pessoas. Antes de propor avaliação em serviço, explicite riscos, revisão humana, possibilidade de discordar, registro de incidentes e critérios de suspensão. O DECIDE-AI ajuda a organizar perguntas sobre fatores humanos e utilidade em avaliação clínica inicial.

Esta oficina termina com uma proposta de trabalho. Qualquer etapa com pacientes, dados de saúde ou uso assistencial exige análise e autorizações próprias. Compartilhe no repositório aberto somente conteúdo fictício e autorizado. A troca de registros do serviço deve ocorrer em ambiente institucional apropriado, com acesso definido pelos responsáveis.

## 40–80 min

Preencha a ficha com uma situação fictícia ou carregue o exemplo S03. Exporte a versão 1, peça uma leitura independente e gere a segunda versão com a justificativa.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Voltem ao caso S03. Quem pode dizer se o contexto basta? Quem pode localizar o arquivo de origem? Quem tem autoridade para interromper uma etapa se a resposta não for confiável?

Preencham uma primeira versão sem consultar o exemplo. Exportem a ficha e enviem pelo canal institucional para a dupla revisora. Ela aplica a regra a S03 e S04 e devolve as dúvidas. Só então comparem com o exemplo, preservem a primeira versão e escrevam a segunda.

## 80–110 min

O serviço devolve a ficha dizendo que “revisar a imagem” não explica o que fazer. Transforme a frase em uma ação verificável. Quem recupera a versão de origem? Quem confirma que o contexto agora é suficiente? O que o sistema deve devolver se a falha persistir?

O serviço avalia se a ficha ajuda no trabalho. A equipe de desenvolvimento demonstra uma correção reproduzível. Quem coordena registra os responsáveis e o prazo de revisão. Cada participante apresenta individualmente uma limitação que ainda exige evidência.

[Resultado esperado] Uma entrega aceitável separa dado ausente de resposta negativa, registra a mudança da regra, nomeia papéis e estabelece uma condição de interrupção. Não há uma ficha única. Um bom teste é obter de outro grupo a mesma decisão para um caso que não aparece entre os exemplos do manual.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

A equipe técnica alterou o recorte de todas as imagens. Qual ação preserva a rastreabilidade?

Sobrescrever a pasta original / Versionar o recorte e rever as anotações afetadas / Apagar os casos discordantes

[Gabarito] Versionar o recorte e rever as anotações afetadas. A geometria pode mudar o contexto e a validade das anotações. Guarde a origem e a revisão.

O que demonstra melhor que uma regra ficou compreensível?

Outra equipe a aplicou a exemplos novos e justificou a decisão / A ficha ficou maior / Todos usaram o mesmo programa

[Gabarito] Outra equipe a aplicou a exemplos novos e justificou a decisão. A reprodução independente testa a comunicação em condições mais próximas do trabalho conjunto.

## 110–120 min

Para encerrar, peço que cada pessoa diga uma decisão que antes deixaria para a outra equipe e que agora quer discutir em conjunto. Registrem o próximo responsável e o que ainda está em aberto.

[Oriente a tarefa de 30 minutos.]

Entregue as duas versões e indique qual dúvida foi resolvida. Individualmente, descreva um risco residual e qual evidência faria você rever a decisão. Não inclua dados de pacientes.

