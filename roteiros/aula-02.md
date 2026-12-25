# Aula 02 — De um exame a um conjunto de dados

Roteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.

## 00–15 min

Vou desenhar uma árvore. Na raiz há uma pessoa, depois dois exames, depois os recortes. Contem os arquivos. Agora contem as pessoas. Qual desses números aparece no resumo do trabalho?

Uma panorâmica originou dois recortes e uma cópia comprimida. Se os três arquivos forem sorteados separadamente, o algoritmo poderá encontrar no teste parte do exame que já viu no treino. Um resultado alto pode refletir reconhecimento de particularidades daquele indivíduo.

Seis arquivos representam seis pessoas?

[Ouça duas respostas e registre as diferenças.]

## 15–40 min

A unidade de análise

Diferencie pessoa, exame, imagem e região de interesse. Uma pessoa pode realizar mais de um exame. Um exame pode produzir várias imagens. Uma imagem pode gerar recortes por lado ou dente. O identificador de grupo mantém essas relações sem exigir o nome do paciente na planilha de trabalho. Um código reversível ainda pode corresponder a dado pessoal.

Uma linha por recorte pode servir para treinar, enquanto a separação entre conjuntos ocorre por pessoa. Decida também qual será o denominador do resultado. Acertar nove de dez recortes não indica quantas pessoas tiveram todos os seus recortes corretos. Para avaliar a transferência de um serviço para outro, planeje uma amostra independente do segundo serviço.

O que acompanha os pixels

DICOM é um padrão para representar e intercambiar imagens e informações relacionadas. Pode reunir dados de aquisição, dimensões e informações pessoais. Uma exportação PNG pode preservar os pixels exportados sem conservar todos os valores, atributos e ajustes do arquivo de origem. A extensão do nome não informa sozinha como o arquivo foi preparado.

Antes de qualquer fluxo real, os responsáveis devem avaliar finalidade, autorização, base legal, acesso, guarda e descarte. Identificadores podem aparecer no nome, em campos privados ou gravados nos pixels. Apagar o nome do arquivo é insuficiente. Nesta formação, use somente as linhas fictícias fornecidas e nunca envie exames a repositórios públicos, chats ou ferramentas abertas.

Separar antes de transformar

Treino ajusta o modelo. Validação orienta escolhas. Teste estima o desempenho da versão escolhida em exemplos preservados. Atribua cada pessoa a um único conjunto antes de criar novas versões. Se usar uma média global para normalizar intensidades, estime-a apenas no treino e aplique o valor fixado aos demais conjuntos.

Procure ainda um atalho. Se todas as imagens positivas vierem do aparelho A e as negativas do B, a marca do sensor pode parecer informativa. Solicite exemplos de ambas as classes nos dois aparelhos. Registre o período de coleta, as exclusões e a população que ficou de fora. Uma divisão sem vazamento não elimina esse viés.

## 40–80 min

Localize as pessoas repetidas entre conjuntos. Redistribua as linhas até eliminar o vazamento sem esvaziar nenhum conjunto. Procure um segundo problema na composição da amostra.

[Peça uma previsão, demonstre e deixe as duplas repetirem.]

Deixe a turma corrigir as linhas antes de mostrar a sugestão. Peça que escondam mentalmente o dente e observem apenas o código do aparelho. Ainda é possível antecipar a classe?

A primeira dupla separa as linhas por arquivo. A segunda procura a mesma pessoa em mais de uma coluna e inspeciona os aparelhos. Troquem apenas um código de pessoa por vez e anotem a primeira divisão que respeita os grupos. Discutam se ela permite avaliar o efeito do sensor.

## 80–110 min

O serviço entrega 50 panorâmicas de 40 pessoas. Cada imagem gera um lado direito, um esquerdo e uma cópia comprimida de cada lado. Quantas linhas aparecem na planilha? Se a pergunta for sobre pacientes, qual número deve permanecer no resumo? E se dois exames da mesma pessoa tiverem sido feitos em dias diferentes?

A Radiologia descreve a origem, a população e os critérios de seleção. A Computação devolve contagens de pessoas, exames e regiões por conjunto, além da tabela entre sensor e rótulo. O grupo só prossegue quando identifica quem pode acessar cada versão.

[Resultado esperado] Na situação discutida há 200 derivados de 50 exames e 40 pessoas. No laboratório, P01 e P03 vazam na partida. Uma divisão possível é P01 e P02 no treino, P03 e P04 na validação e P05 e P06 no teste. Ainda falta cruzar aparelho e classe.

[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]

Onde deve ficar uma nova cópia do exame de P01, que pertence ao treino?

No teste para avaliar compressão / Na validação por ter outro nome / No mesmo conjunto de P01

[Gabarito] No mesmo conjunto de P01. A transformação não cria um indivíduo independente. Testar compressão exige exemplos reservados para esse fim.

Apagar o nome do arquivo DICOM elimina todo o risco de identificação?

Sim, se for uma cópia / Não, é preciso revisar atributos e pixels / Sim, basta mudar a extensão

[Gabarito] Não, é preciso revisar atributos e pixels. Dados identificáveis podem estar nos próprios pixels e em vários atributos, inclusive privados.

## 110–120 min

Se sim, existe um atalho. Ninguém garante que o algoritmo o usou, mas o desenho permite que ele o faça. Vamos levar para a próxima aula uma imagem e o histórico das transformações que ela sofreu.

[Oriente a tarefa de 30 minutos.]

Entregue a divisão corrigida, o número de pessoas e o de imagens. Explique por que ter um aparelho exclusivo para cada classe impede interpretar bem o teste.

