# Aula 02 — De um exame a um conjunto de dados

Roteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.

## 00–15 min · Problema de abertura

Vou desenhar uma árvore. Na raiz há uma pessoa, depois dois exames, depois os recortes. Contem os arquivos. Agora contem as pessoas. Qual desses números aparece no resumo do trabalho?

Uma panorâmica originou dois recortes e uma cópia comprimida. Se os três arquivos forem sorteados separadamente, o algoritmo poderá encontrar no teste parte do exame que já viu no treino. Um resultado alto pode refletir reconhecimento de particularidades daquele indivíduo.

Seis arquivos representam seis pessoas?

Ao terminar, você deverá montar um inventário auditável, localizar vazamentos mesmo com arquivos de nomes diferentes e propor um teste que responda à pergunta do serviço.

[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]

## 15–55 min · Leitura guiada e cálculos

[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]

A unidade de análise

Diferencie pessoa, exame, imagem e região de interesse. Uma pessoa pode realizar mais de um exame. Um exame pode produzir várias imagens. Uma imagem pode gerar recortes por lado ou dente. O identificador de grupo mantém essas relações sem exigir o nome do paciente na planilha de trabalho. Um código reversível ainda pode corresponder a dado pessoal.

Uma linha por recorte pode servir para treinar, enquanto a separação entre conjuntos ocorre por pessoa. Decida também qual será o denominador do resultado. Acertar nove de dez recortes não indica quantas pessoas tiveram todos os seus recortes corretos. Para avaliar a transferência de um serviço para outro, planeje uma amostra independente do segundo serviço.

O primeiro arquivo a enviar é um inventário

A equipe de Odontologia comunica que há duas mil imagens disponíveis. Antes de combinar treinamento, peça um quadro de contagens por origem, período e tipo de exame, sem identificadores pessoais. Saber que dois mil recortes vieram de 500 panorâmicas de 430 pessoas muda a avaliação do volume e das dependências. O dado inicial que falta pode ser uma chave de ligação, e não mais uma imagem.

Pessoa fictícia · Exame · Derivação · Origem · Destino

P01 · E10 · Lado direito · A · Treino

P01 · E10 · Cópia JPEG do lado direito · A · Teste

P01 · E11 · Novo exame após seis meses · B · Validação

P02 · E12 · Lado esquerdo · B · Teste

A segunda linha repete quase toda a informação da primeira. A terceira não é duplicata, mas compartilha anatomia e possivelmente tratamentos anteriores. Para estimar desempenho em pessoas inéditas, agrupe as três. Para estimar acompanhamento em pessoas já conhecidas, desenhe outro estudo com uma data de corte e explique o que o modelo poderia conhecer até aquela data. (Tejani et al., 2024)

Quanto vazamento pode haver num sorteio ingênuo?

Suponha que cada pessoa contribua com dois recortes, sorteados independentemente para treino com probabilidade 0,8 ou teste com probabilidade 0,2. Uma pessoa vaza quando o primeiro entra no treino e o segundo no teste, ou vice-versa. A probabilidade vale 0,8 × 0,2 + 0,2 × 0,8 = 0,32. Em 100 pessoas, esperaríamos 32 repartidas, mesmo sem nenhuma cópia idêntica.

P(dividir uma pessoa) = 1 − pᵏ − (1 − p)ᵏ

O expoente k conta os derivados por pessoa. Subtraímos os dois eventos sem mistura, todos no treino ou todos no teste. A fórmula supõe duas partições e sorteios independentes. Ela não estima quanto a acurácia foi inflada. Confira o efeito de criar mais recortes. Depois teste uma alocação por pessoa no laboratório.

[Demonstração] Sorteiem dois recortes e depois quatro, mantendo 80% no treino. A probabilidade de misturar uma pessoa sobe de 32% para 58,88%. Peça uma alternativa que elimine essa mistura.

[Aguarde as hipóteses da turma] Um verificador de arquivos idênticos resolve o problema?

[Após a tentativa] Ele encontra cópias byte a byte. Uma conversão para JPEG pode alterar os bytes e preservar a identidade anatômica. A equipe precisa reconstruir as relações entre pessoas, exames, lados e versões. Imagens sem ligação confiável devem ter destino documentado.

O que acompanha os pixels

DICOM é um padrão para representar e intercambiar imagens e informações relacionadas. Pode reunir dados de aquisição, dimensões e informações pessoais. Uma exportação PNG pode preservar os pixels exportados sem conservar todos os valores, atributos e ajustes do arquivo de origem. A extensão do nome não informa sozinha como o arquivo foi preparado.

Antes de qualquer fluxo real, os responsáveis devem avaliar finalidade, autorização, base legal, acesso, guarda e descarte. Identificadores podem aparecer no nome, em campos privados ou gravados nos pixels. Apagar o nome do arquivo é insuficiente. Nesta formação, use somente as linhas fictícias fornecidas e nunca envie exames a repositórios públicos, chats ou ferramentas abertas.

Como compartilhar informação sem perder a origem

Separe três objetos. O inventário informa quantos registros existem. O dicionário define o significado de cada coluna. O manifesto liga cada arquivo autorizado ao grupo e à versão de processamento. Comece a conversa com os dois primeiros. Se a finalidade puder ser discutida com uma linha fictícia, não há razão pedagógica para circular uma imagem clínica.

Campo do exemplo · Exemplo · Regra de aceitação

grupo · P01 · Mesmo código em todos os exames da pessoa

imagem_origem · E10 · Um original preservado por identificador

derivado · D02 · Informa lado, recorte e transformação

avaliabilidade · NA · Motivo obrigatório se não avaliável

referencia · pendente · Distinguir vazio, negativo e ainda não lido

particao · treino · Nenhum grupo cruza o teste de pessoas novas

No fluxo real, o serviço custodiante deve controlar a vinculação com a identidade. Se houver chave que permita reidentificação, consulte os responsáveis por proteção de dados antes de chamar a base de anônima. A opção de limpeza de pixels da norma DICOM trata informação inscrita na própria matriz. Ela ilustra por que uma planilha sem nome não prova que a imagem também está livre de identificadores. (DICOM PS3.15, 2026c) (Brasil, Lei 13.709/2018)

Auditoria que as duas áreas conseguem executar

Solicite uma tabela que cruze a origem com o rótulo. Se houver 100 positivos e nenhum negativo no aparelho A, e o inverso em B, o nome do equipamento já separa as classes. Retirar a coluna da planilha pode não resolver o problema, pois bordas, ruído e processamento permanecem na imagem. Peça também a distribuição por período e por presença de restaurações. Um padrão diferente entre serviços pode ter uma explicação clínica.

[Aguarde as hipóteses da turma] O que fazer se o serviço B só dispõe de encaminhamentos complexos?

[Após a tentativa] Declare a população realmente representada. Se a finalidade inclui exames de rotina, procure amostra compatível e avalie separadamente o desempenho por origem. Repetir recortes de casos complexos não cria os exames ausentes.

Separar antes de transformar

Treino ajusta o modelo. Validação orienta escolhas. Teste estima o desempenho da versão escolhida em exemplos preservados. Atribua cada pessoa a um único conjunto antes de criar novas versões. Se usar uma média global para normalizar intensidades, estime-a apenas no treino e aplique o valor fixado aos demais conjuntos.

Procure ainda um atalho. Se todas as imagens positivas vierem do aparelho A e as negativas do B, a marca do sensor pode parecer informativa. Solicite exemplos de ambas as classes nos dois aparelhos. Registre o período de coleta, as exclusões e a população que ficou de fora. Uma divisão sem vazamento não elimina esse viés.

O que aconteceu ao trocar de centro?

Krois e colegas avaliaram a detecção de lesões apicais em panorâmicas. Usaram 650 imagens da Charité, na Alemanha, e 650 da KGMU, na Índia. Na comparação inicial, treinaram com 500 imagens da Charité e avaliaram 150 imagens de cada centro. A medida F1 combina a proporção de alertas corretos e a proporção de positivos detectados. Não equivale à porcentagem de exames corretos. (Krois et al., 2021)

Teste com treino inicial na Charité · F1 médio ± desvio padrão

Charité · 54,1 ± 0,8%

KGMU · 32,7 ± 0,8%

A diferença foi de 21,4 pontos percentuais. Alinhar características dos pixels não solucionou a transferência. Ao modificar a participação de imagens da KGMU no treino, o desempenho nesse centro melhorou, enquanto o da Charité diminuiu. A composição dos casos, incluindo restaurações e obturações de canais, ajudou a interpretar as diferenças. O artigo não autoriza concluir que uma nacionalidade ou um aparelho causou o efeito. (Krois et al., 2021)

Defina o teste antes de receber os resultados

Para testar pacientes inéditos do mesmo período, separe grupos por pessoa. Para verificar se a atualização de um sensor mudou o desempenho, reserve um período posterior e documente outras mudanças simultâneas. Para verificar transferência geográfica, preserve um serviço externo e sua rotina de aquisição. Se o serviço externo passa a fornecer exemplos para ajustar o modelo, reserve novos casos para testar a versão adaptada.

## 55–85 min · Laboratório

Localize as pessoas repetidas entre conjuntos. Redistribua as linhas até eliminar o vazamento sem esvaziar nenhum conjunto. Procure um segundo problema na composição da amostra.

[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]

Deixe a turma corrigir as linhas antes de mostrar a sugestão. Peça que escondam mentalmente o dente e observem apenas o código do aparelho. Ainda é possível antecipar a classe?

A primeira dupla separa as linhas por arquivo. A segunda procura a mesma pessoa em mais de uma coluna e inspeciona os aparelhos. Troquem apenas um código de pessoa por vez e anotem a primeira divisão que respeita os grupos. Discutam se ela permite avaliar o efeito do sensor.

## 85–110 min · Discussão e avaliação

O serviço entrega 50 panorâmicas de 40 pessoas. Cada imagem gera um lado direito, um esquerdo e uma cópia comprimida de cada lado. Quantas linhas aparecem na planilha? Se a pergunta for sobre pacientes, qual número deve permanecer no resumo? E se dois exames da mesma pessoa tiverem sido feitos em dias diferentes?

A Radiologia descreve a origem, a população e os critérios de seleção. A Computação devolve contagens de pessoas, exames e regiões por conjunto, além da tabela entre sensor e rótulo. O grupo só prossegue quando identifica quem pode acessar cada versão.

Simulem uma reunião de recebimento da base. Entreguem um inventário com contagens antes e depois de cada exclusão, uma tabela por aparelho e rótulo e uma regra para os exames sem chave de grupo. O grupo revisor deve identificar qual população a avaliação representa e qual afirmação ainda seria prematura.

[Resultado esperado da oficina] Na situação discutida há 200 derivados de 50 exames e 40 pessoas. No laboratório, P01 e P03 vazam na partida. Uma divisão possível é P01 e P02 no treino, P03 e P04 na validação e P05 e P06 no teste. Ainda falta cruzar aparelho e classe.

[Faça a votação antes de comentar cada resposta.]

1. Onde deve ficar uma nova cópia do exame de P01, que pertence ao treino?

No teste para avaliar compressão / Na validação por ter outro nome / No mesmo conjunto de P01

[Gabarito] No mesmo conjunto de P01. A transformação não cria um indivíduo independente. Testar compressão exige exemplos reservados para esse fim.

2. Apagar o nome do arquivo DICOM elimina todo o risco de identificação?

Sim, se for uma cópia / Não, é preciso revisar atributos e pixels / Sim, basta mudar a extensão

[Gabarito] Não, é preciso revisar atributos e pixels. Dados identificáveis podem estar nos próprios pixels e em vários atributos, inclusive privados.

3. Cada pessoa fornece dois recortes sorteados independentemente em 80% e 20%. Qual a probabilidade de aparecer nos dois conjuntos?

16% / 32% / 80%

[Gabarito] 32%. Há duas ordens possíveis de separação, cada uma com probabilidade de 16%.

4. O F1 foi menor em outro centro. Qual hipótese merece investigação?

A composição clínica da amostra e a forma de aquisição / O idioma falado pelos pacientes explica a queda / A diferença só pode ser uma falha de arquivo

[Gabarito] A composição clínica da amostra e a forma de aquisição. O estudo encontrou diferenças ligadas ao estado dentário. A contribuição de fatores específicos precisa ser investigada.

5. O serviço de teste enviou imagens para ajustar o modelo. O que fazer para avaliar a versão nova?

Excluir as previsões ruins / Reapresentar a pontuação antiga / Reservar casos independentes que não orientaram mudanças

[Gabarito] Reservar casos independentes que não orientaram mudanças. A informação usada para adaptar o sistema já participou de seu desenvolvimento.

## 110–120 min · Fechamento

Se sim, existe um atalho. Ninguém garante que o algoritmo o usou, mas o desenho permite que ele o faça. Vamos levar para a próxima aula uma imagem e o histórico das transformações que ela sofreu.

[Oriente a entrega de 30 minutos.]

Entregue a divisão corrigida, o número de pessoas e o de imagens. Explique por que ter um aparelho exclusivo para cada classe impede interpretar bem o teste.

## Referências comentadas

Tejani et al., 2024 · Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update. Radiology: Artificial Intelligence 6, e240300. https://doi.org/10.1148/ryai.240300 — Itens 10–13 para preparo, 14–18 para referência, 19–21 para partições e 32–35 para testes e fluxo amostral.

DICOM PS3.15, 2026c · Security and System Management Profiles. NEMA, anexo E, Basic Application Level Confidentiality Profile. https://dicom.nema.org/Medical/dicom/2026c/output/html/part15.html — Consulte as opções de limpeza de pixels e atributos identificadores.

Brasil, Lei 13.709/2018 · Lei Geral de Proteção de Dados Pessoais. Texto compilado, arts. 5º, 6º, 11 e 46. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm — Distinga dado de saúde, finalidade, necessidade, hipótese legal e segurança.

Krois et al., 2021 · Generalizability of deep learning models for dental image analysis. Scientific Reports 11, 6102. https://doi.org/10.1038/s41598-021-85454-5 — Compare os dois centros e as tentativas de reduzir a diferença de desempenho.

