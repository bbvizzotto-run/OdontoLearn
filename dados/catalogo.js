window.CATALOGO = {
  "modulos": [
    {
      "id": "dados",
      "titulo": "Da pergunta à anotação",
      "aulas": [
        1,
        2,
        3,
        4
      ]
    },
    {
      "id": "modelos",
      "titulo": "Do treino à decisão",
      "aulas": [
        5,
        6,
        7,
        8
      ]
    }
  ],
  "aulas": [
    {
      "n": 1,
      "titulo": "Do raciocínio clínico à IA",
      "resumo": "Quem escolhe o que a máquina deve responder?",
      "termos": "Uma panorâmica mostra a projeção das raízes de um terceiro molar inferior atravessando o trajeto aparente do canal mandibular. Um colega pede que a IA “avalie o risco”. Qual seria o primeiro dado a pedir antes de escolher um algoritmo? O que significa aprender? Inteligência artificial é um campo amplo que inclui sistemas baseados em conhecimento e métodos que aprendem padrões. Em uma regra explícita, alguém escreve a condição e a consequência. Em aprendizado de máquina, ou machine learning, uma família de funções é escolhida e parâmetros são ajustados a partir de exemplos. Aprendizado profundo é uma parte desse campo que usa redes com várias camadas para aprender representações. Se a equipe fixa que todo recorte incompleto deve voltar para revisão, escreveu uma regra. Se mostra exemplos de recortes aceitáveis e inadequados para que um algoritmo aprenda a distingui-los, realizou aprendizado supervisionado. O exemplo acompanhado de uma resposta é chamado de exemplo rotulado. A decisão sobre o que conta como aceitável continua nas mãos de quem definiu a tarefa. Uma imagem, três perguntas A classificação responde por uma unidade, por exemplo, se a região é avaliável. A detecção indica onde estão os objetos, frequentemente por retângulos. A segmentação atribui uma categoria a cada pixel para representar a extensão de uma estrutura. Uma caixa pode conter muito fundo. Uma máscara pode delimitar o canal e ainda assim não responder se o exame é suficiente para determinada finalidade. Um programa pode devolver um recorte marcado, uma classificação de visibilidade ou um escore de risco. Para testar cada saída, o especialista precisa decidir a unidade que será avaliada e de onde virá a resposta de referência. Peça ao colega um exemplo em que o dente esteja bem localizado e a relação com o canal ainda seja impossível de avaliar. Como perguntar ao especialista Comece com um verbo e uma unidade. “Classificar cada recorte de terceiro molar quanto à possibilidade de avaliar a sobreposição aparente na projeção.” Agora pergunte o que torna a resposta impossível. Se uma borda importante ficou fora do quadro, há motivo para pedir revisão do recorte. A ausência de informação não sustenta uma resposta negativa. Uma revisão de 16 estudos de leitura assistida encontrou diferenças entre tarefas. Em uma delas, a acurácia aumentou enquanto a sensibilidade diminuiu. Pergunte qual desempenho interessa ao serviço e com quem o sistema será comparado. Guarde essa questão para a aula 7. Altere a visibilidade do canal mantendo o restante fixo. Depois mude a tarefa e explique por que a anotação necessária mudou. Redija uma frase com usuário, tarefa, unidade e resultado esperado. Inclua uma situação que exige revisão. Peça que um colega descreva, sem ajuda, qual arquivo ele devolveria. # Quatro interpretações para a mesma solicitação # De um pedido vago a uma linha de dados # Uma conta que explica por que um sinal forte pode enganar # Da imagem ao par que ensina o modelo # Como avaliar um sinal antes de treinar uma rede? # Leitura de ensaio • quem mudou de comportamento? # Como entregar uma pergunta testável à Computação Lee et al., 2022 A No-Math Primer on the Principles of Machine Learning for Radiologists Othman e Alolayan, 2026 Diagnostic Accuracy of Panoramic Radiographic Signs for Predicting Inferior Alveolar Nerve Injury Following Mandibular Third Molar Surgery: A Systematic Review and Meta-Analysis Van Calster et al., 2019 Calibration: the Achilles heel of predictive analytics Maier-Hein et al., 2024 Metrics reloaded: recommendations for image analysis validation Tejani et al., 2024 Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update Yerebairapura Math et al., 2025 Augmented intelligence in oral and maxillofacial radiology: a systematic review Mertens et al., 2021 Artificial intelligence for caries detection: Randomized trial",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "O que significa aprender?"
        },
        {
          "id": "2",
          "nome": "Uma imagem, três perguntas"
        },
        {
          "id": "3",
          "nome": "Como perguntar ao especialista"
        },
        {
          "id": "tarefas",
          "nome": "Regras e tarefas",
          "lab": {
            "titulo": "Regras e tarefas",
            "resumo": "Altere a visibilidade do canal mantendo o restante fixo. Depois mude a tarefa e explique por que a anotação necessária mudou."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 2,
      "titulo": "De um exame a um conjunto de dados",
      "resumo": "Seis arquivos representam seis pessoas?",
      "termos": "Uma panorâmica originou dois recortes e uma cópia comprimida. Se os três arquivos forem sorteados separadamente, o algoritmo poderá encontrar no teste parte do exame que já viu no treino. Um resultado alto pode refletir reconhecimento de particularidades daquele indivíduo. A unidade de análise Diferencie pessoa, exame, imagem e região de interesse. Uma pessoa pode realizar mais de um exame. Um exame pode produzir várias imagens. Uma imagem pode gerar recortes por lado ou dente. O identificador de grupo mantém essas relações sem exigir o nome do paciente na planilha de trabalho. Um código reversível ainda pode corresponder a dado pessoal. Uma linha por recorte pode servir para treinar, enquanto a separação entre conjuntos ocorre por pessoa. Decida também qual será o denominador do resultado. Acertar nove de dez recortes não indica quantas pessoas tiveram todos os seus recortes corretos. Para avaliar a transferência de um serviço para outro, planeje uma amostra independente do segundo serviço. O que acompanha os pixels DICOM é um padrão para representar e intercambiar imagens e informações relacionadas. Pode reunir dados de aquisição, dimensões e informações pessoais. Uma exportação PNG pode preservar os pixels exportados sem conservar todos os valores, atributos e ajustes do arquivo de origem. A extensão do nome não informa sozinha como o arquivo foi preparado. Antes de qualquer fluxo real, os responsáveis devem avaliar finalidade, autorização, base legal, acesso, guarda e descarte. Identificadores podem aparecer no nome, em campos privados ou gravados nos pixels. Apagar o nome do arquivo é insuficiente. Nesta formação, use somente as linhas fictícias fornecidas e nunca envie exames a repositórios públicos, chats ou ferramentas abertas. Separar antes de transformar Treino ajusta o modelo. Validação orienta escolhas. Teste estima o desempenho da versão escolhida em exemplos preservados. Atribua cada pessoa a um único conjunto antes de criar novas versões. Se usar uma média global para normalizar intensidades, estime-a apenas no treino e aplique o valor fixado aos demais conjuntos. Procure ainda um atalho. Se todas as imagens positivas vierem do aparelho A e as negativas do B, a marca do sensor pode parecer informativa. Solicite exemplos de ambas as classes nos dois aparelhos. Registre o período de coleta, as exclusões e a população que ficou de fora. Uma divisão sem vazamento não elimina esse viés. Localize as pessoas repetidas entre conjuntos. Redistribua as linhas até eliminar o vazamento sem esvaziar nenhum conjunto. Procure um segundo problema na composição da amostra. Entregue a divisão corrigida, o número de pessoas e o de imagens. Explique por que ter um aparelho exclusivo para cada classe impede interpretar bem o teste. # O primeiro arquivo a enviar é um inventário # Quanto vazamento pode haver num sorteio ingênuo? # Como compartilhar informação sem perder a origem # Auditoria que as duas áreas conseguem executar # O que aconteceu ao trocar de centro? # Defina o teste antes de receber os resultados Tejani et al., 2024 Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update DICOM PS3.15, 2026c Security and System Management Profiles Brasil, Lei 13.709/2018 Lei Geral de Proteção de Dados Pessoais Krois et al., 2021 Generalizability of deep learning models for dental image analysis",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "A unidade de análise"
        },
        {
          "id": "2",
          "nome": "O que acompanha os pixels"
        },
        {
          "id": "3",
          "nome": "Separar antes de transformar"
        },
        {
          "id": "amostra",
          "nome": "Auditoria da amostra",
          "lab": {
            "titulo": "Auditoria da amostra",
            "resumo": "Localize as pessoas repetidas entre conjuntos. Redistribua as linhas até eliminar o vazamento sem esvaziar nenhum conjunto. Procure um segundo problema na composição da amostra."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 3,
      "titulo": "O que muda quando tratamos uma imagem?",
      "resumo": "A linha sumiu na aquisição ou na cópia?",
      "termos": "Uma colega enxerga uma linha fina no arquivo de origem. Na cópia recebida pela equipe de desenvolvimento, a linha parece interrompida. Antes de discutir a anatomia, precisamos reproduzir a transformação e localizar o passo em que as versões se afastaram. Da matriz à tela Uma imagem em tons de cinza pode ser vista como uma matriz de números. Em oito bits sem sinal, há 256 códigos, de 0 a 255. A imagem de origem pode ter mais níveis. Dimensões em pixels descrevem quantas amostras foram armazenadas. Para transformar uma distância em pixels em medida física, é preciso conhecer escala, geometria e condições de aquisição pertinentes. A janela define quais intensidades vão ocupar a faixa exibida. Seu centro desloca essa faixa e a largura controla o intervalo. Uma janela estreita amplia diferenças dentro dela e pode tornar dois valores fora dela igualmente brancos ou pretos. Mudar a visualização preservando a matriz de origem é diferente de exportar definitivamente a tela ajustada. Recorte, resolução e compressão Um recorte pode retirar contexto sem modificar os pixels mantidos. Reduzir 480 colunas para 120 reúne informação de várias amostras. Ampliar novamente não restaura detalhes perdidos. O JPEG convencional com perdas altera a representação e pode introduzir artefatos de bloco. A qualidade escolhida no navegador não equivale a uma razão de compressão fixa. O laboratório usa um padrão com traços e pares de linhas, sem anatomia real. Primeiro transforme só a janela. Depois reduza as dimensões. Por fim, compare duas qualidades de JPEG nas mesmas dimensões. A diferença média absoluta é a média das distâncias entre os tons dos pixels correspondentes. Uma diferença pequena no quadro inteiro pode ocultar uma mudança local relevante. Como documentar uma cópia Preserve o original e atribua um identificador à cópia. Registre a origem, as dimensões antes e depois, o algoritmo de reamostragem, os parâmetros de janela e o formato de saída. Ao recortar, registre também a origem do recorte para transportar as coordenadas das máscaras. Use a mesma transformação geométrica para imagem e anotação, preservando os códigos das classes. Uma revisão de escopo em Odontologia encontrou resultados diferentes conforme a tarefa e o formato estudados. Defina qual detalhe precisa sobreviver e compare leituras independentes em pares de versões. Não transforme a preferência visual por uma imagem mais contrastada em conclusão sobre desempenho diagnóstico. Deixe a janela em 128 e 256. Reduza a largura da imagem de 480 para 120 pixels. Restaure a resolução e altere somente o JPEG. Observe as linhas de menor espaçamento. Registre dois ensaios, alterando uma variável por vez. Informe tamanho, diferença média e efeito nos traços finos. Proponha um critério de aceitação que dependa da tarefa. # O que exatamente chegou ao programa? # Uma medida precisa pode estar na escala errada # Quando a grade cria uma estrutura # Como uma média esconde um erro # Leitura crítica de um experimento de transmissão # Entrega à Computação DICOM PS3.3, 2024e VOI LUT Module Tejani et al., 2024 Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update Miranda-Viana et al., 2024 Influence of the digital file format on radiographic diagnostic in dentistry: a scoping review Torralba, Isola e Freeman, 2024 Image Sampling and Aliasing Madlum et al., 2021 Influence of the file format and transmission app on the radiographic diagnosis of caries lesions",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "Da matriz à tela"
        },
        {
          "id": "2",
          "nome": "Recorte, resolução e compressão"
        },
        {
          "id": "3",
          "nome": "Como documentar uma cópia"
        },
        {
          "id": "imagem",
          "nome": "Bancada de imagem",
          "lab": {
            "titulo": "Bancada de imagem",
            "resumo": "Deixe a janela em 128 e 256. Reduza a largura da imagem de 480 para 120 pixels. Restaure a resolução e altere somente o JPEG. Observe as linhas de menor espaçamento."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 4,
      "titulo": "Como especialistas produzem uma referência",
      "resumo": "Quando “não vi” significa “não consigo avaliar”?",
      "termos": "Dois profissionais observam o mesmo recorte. Um assinala ausência de sobreposição. O outro diz que falta parte do trajeto. Se anotarmos apenas um zero na planilha, a equipe de Computação nunca saberá que houve dúvida sobre a própria possibilidade de avaliar a região. Um manual que caiba em uma página Defina primeiro a unidade, as estruturas necessárias e a condição mínima de qualidade. Neste exercício fictício, marque “sim” se as projeções se cruzam ou compartilham área visível. Marque “não” se há separação visível em toda a região de interesse. Se o campo estiver incompleto ou o limite for indistinguível, use “não avaliável”. Um toque de bordas sem área comum deve ir para revisão. Não confunda uma resposta não preenchida com uma avaliação impossível. A primeira é uma pendência de preenchimento. A segunda informa algo sobre a imagem e pode motivar nova revisão. Documente o motivo e o que fazer com essas linhas. Excluí-las silenciosamente pode tornar o conjunto artificialmente fácil. Leituras independentes Cada leitor registra sua observação sem conhecer a previsão do modelo nem a anotação do colega. Depois compare as respostas caso a caso. A concordância bruta é o número de coincidências dividido pelo número de pares completos. Cinco coincidências em seis pares correspondem a 83,3%. Isso não mede acurácia, pois nenhum dos leitores é tomado como verdade. Se quase todos os exemplos forem negativos, responder sempre “não” pode gerar alta concordância. Inspecione quais categorias são confundidas. Em estudos maiores, estatísticas que consideram o acordo esperado ao acaso podem complementar a tabela. Seis exemplos servem aqui para discussão, sem sustentar inferência clínica. Como resolver uma divergência O grupo volta à definição, registra a causa e decide se deve ajustar a instrução ou pedir uma terceira leitura. Para uma tarefa de aparência radiográfica, um consenso documentado pode ser uma referência útil. Uma pergunta sobre a presença efetiva de doença pode precisar de evidência independente e um desenho diferente. Se a regra for modificada, identifique quais casos antigos precisam de revisão. Preserve as duas respostas originais, a versão do manual, a decisão posterior e a justificativa. Esse histórico permite distinguir uma mudança na imagem de uma mudança na forma de interpretá-la. Anote os seis casos antes de revelar o segundo leitor simulado. Compare as respostas e selecione uma divergência para explicar. Se houver acordo completo, teste uma definição alternativa. Escreva a versão 2 de uma regra. Inclua um exemplo positivo, um negativo e uma condição não avaliável. Descreva quem decide um impasse e quais linhas devem ser revistas. # Construa um manual que sobreviva à troca de turno # Decomponha as coincidências # Escolha a análise pela escala # O que muda quando o examinador é o mesmo? # Quando os dois leitores erram juntos Tejani et al., 2024 Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update Hallgren, 2012 Computing Inter-Rater Reliability for Observational Data: An Overview and Tutorial Othman e Alolayan, 2026 Diagnostic Accuracy of Panoramic Radiographic Signs for Predicting Inferior Alveolar Nerve Injury Following Mandibular Third Molar Surgery: A Systematic Review and Meta-Analysis Madlum et al., 2021 Influence of the file format and transmission app on the radiographic diagnosis of caries lesions",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "Um manual que caiba em uma página"
        },
        {
          "id": "2",
          "nome": "Leituras independentes"
        },
        {
          "id": "3",
          "nome": "Como resolver uma divergência"
        },
        {
          "id": "leitores",
          "nome": "Concordância entre leitores",
          "lab": {
            "titulo": "Concordância entre leitores",
            "resumo": "Anote os seis casos antes de revelar o segundo leitor simulado. Compare as respostas e selecione uma divergência para explicar. Se houver acordo completo, teste uma definição alternativa."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 5,
      "titulo": "Como o modelo aprende com exemplos",
      "resumo": "Um único rótulo pode mudar a regra aprendida?",
      "termos": "Imagine um indicador sintético de nitidez, de zero a cem. Um especialista julgou se cada exemplo era adequado para uma tarefa. Vamos descobrir qual ponto de corte reproduz melhor essas decisões e o que acontece com exemplos novos. O que ajustamos no treino Chamamos de atributo a informação que entra no algoritmo. Aqui é um número. O rótulo é a decisão fornecida pelo leitor. A regra candidata prevê “adequado” quando o indicador é maior ou igual a um corte. A direção da comparação foi escolhida por quem desenvolveu o exercício. O valor do corte será aprendido. Para cada corte inteiro entre 0 e 101, conte os desacordos com os rótulos de treino. Escolha o corte com menos erros. Em empate, use o menor. Com duas observações, 35 inadequada e 55 adequada, qualquer corte de 36 a 55 funciona. O algoritmo adota 36. Esse desempate também faz parte do método e pode alterar o resultado em dados novos. Por que separar a validação A validação permite comparar alternativas antes de assumir um compromisso. Se os erros forem muitos, inspecione as definições, a representatividade e os atributos. Não mude rótulos apenas para melhorar a pontuação. A alteração realizada aqui é uma experiência controlada para mostrar o efeito de uma divergência. Um método muito flexível pode decorar particularidades do treino. É o sobreajuste. Um método muito restrito pode falhar até no treino. Se duas imagens têm o mesmo indicador e contexto muito diferente, talvez um número não represente a pergunta. O especialista pode indicar uma segunda informação, como a presença de toda a região necessária. Um teste que não guia ajustes Compare duas rodadas na validação e justifique a que deseja avaliar. Fixe a versão antes de abrir o teste. O laboratório trava os controles de treino ao revelar os exemplos finais. Recomeçar com o mesmo teste é uma repetição didática e não cria evidência independente. Uma mudança de sensor pode alterar o indicador mesmo quando a tarefa continua igual. Para saber se o método se transfere, a equipe precisa testar outros cenários com critérios de referência comparáveis. A pequena amostra sintética não fornece um ponto de corte utilizável no atendimento. Observe o corte inicial. Inverta a leitura de 45 no treino e compare os erros de validação. Reponha a leitura original, fixe a versão escolhida e só então revele o teste. Registre os dois cortes, as contagens de erro e o motivo da escolha. Explique por que olhar o teste a cada ajuste fragilizaria a conclusão. # O que significa aprender uma regra? # Por que penalizar confiança excessiva? # Uma atualização de ponta a ponta # Leia a curva antes de pedir mais imagens # O que pedir ao autor de um artigo que obteve 40%? # Quanto vale anotar mais um lote? Lee et al., 2022 A No-Math Primer on the Principles of Machine Learning for Radiologists Google, Machine Learning Crash Course Logistic regression: Loss and regularization Jurafsky e Martin, 2024 Logistic Regression Tejani et al., 2024 Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update Schwendicke et al., 2022 Artificial Intelligence for Caries Detection: Value of Data and Information Krois et al., 2021 Generalizability of deep learning models for dental image analysis",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "O que ajustamos no treino"
        },
        {
          "id": "2",
          "nome": "Por que separar a validação"
        },
        {
          "id": "3",
          "nome": "Um teste que não guia ajustes"
        },
        {
          "id": "treino",
          "nome": "Treino de um classificador",
          "lab": {
            "titulo": "Treino de um classificador",
            "resumo": "Observe o corte inicial. Inverta a leitura de 45 no treino e compare os erros de validação. Reponha a leitura original, fixe a versão escolhida e só então revele o teste."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 6,
      "titulo": "Redes neurais e contornos",
      "resumo": "Duas máscaras com o mesmo Dice erram no mesmo lugar?",
      "termos": "Na aula anterior, alguém forneceu um indicador pronto. Em uma rede convolucional, parte do aprendizado consiste em descobrir quais combinações locais dos pixels ajudam a tarefa. Vamos experimentar uma operação pequena e depois observar como avaliar um contorno. Um filtro percorre a imagem Imagine uma janela de três por três pixels. Multiplique cada intensidade pelo peso que ocupa a mesma posição e some os nove produtos. Repita o cálculo deslocando a janela. O resultado é um mapa de respostas. Um filtro que subtrai o lado esquerdo do direito responde a diferenças horizontais de intensidade, como as produzidas por uma borda vertical. Uma rede combina muitos filtros, termos de ajuste e funções não lineares. A função ReLU substitui valores negativos por zero. No treino, uma função de perda mede o desacordo com a referência e o algoritmo atualiza os pesos para reduzir a perda. O filtro manual desta página ilustra uma operação. Ele não foi treinado para reconhecer uma estrutura. Do mapa à máscara Uma rede de segmentação pode atribuir um escore a cada pixel. Um corte transforma escores em máscara binária. A equipe precisa decidir se inclui a borda, como trata regiões invisíveis e se o contorno deve ser contínuo. A promessa de automatizar o desenho não resolve divergências sobre o que desenhar. No aprendizado por transferência, o ajuste pode começar com pesos obtidos em outra tarefa. Isso pode ajudar com poucos exemplos, mas a utilidade depende da semelhança entre contextos e deve ser comparada sob o mesmo teste. Uma resposta intensa em um mapa de filtro, isoladamente, não mostra a causa de uma decisão clínica. Quanto as regiões coincidem? O coeficiente Dice é duas vezes a área em comum dividida pela soma das áreas das duas máscaras. Se a referência tem 100 pixels, a previsão tem 80 e há 72 em comum, o Dice é 144 dividido por 180, ou 0,80. Com ambas as máscaras vazias, a fórmula é indefinida. A convenção para esse caso precisa ser informada antes da análise. O mesmo total de pixels omitidos pode representar uma perda na extremidade ou uma interrupção no meio do trajeto. Por isso, examine localização, continuidade e distância entre bordas quando forem relevantes. Escolha as métricas de acordo com a finalidade do contorno e com a escala disponível. Alterne os filtros e acompanhe a soma no bloco 3 × 3. Depois mova uma falha de tamanho fixo entre a ponta e o meio da faixa. Compare a forma e o Dice. Anote a soma de um filtro e as áreas das máscaras. Explique qual das duas falhas interrompe a continuidade e proponha uma segunda medida. # Siga um número até o mapa de ativação # Como nove pesos cobrem um exame inteiro? # Por que reduzir para depois ampliar? # Leia o método de Ni e colaboradores como um fluxo de trabalho # Um pixel de erro tem sempre o mesmo efeito? # Complete a avaliação com distâncias Yamashita et al., 2018 Convolutional neural networks: an overview and application in radiology Ni et al., 2024 Towards clinically applicable automated mandibular canal segmentation on CBCT Maier-Hein et al., 2024 Metrics reloaded: recommendations for image analysis validation Büttner et al., 2024 Core outcomes measures in dental computer vision studies (DentalCOMS)",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "Um filtro percorre a imagem"
        },
        {
          "id": "2",
          "nome": "Do mapa à máscara"
        },
        {
          "id": "3",
          "nome": "Quanto as regiões coincidem?"
        },
        {
          "id": "mascaras",
          "nome": "Filtros e segmentação",
          "lab": {
            "titulo": "Filtros e segmentação",
            "resumo": "Alterne os filtros e acompanhe a soma no bloco 3 × 3. Depois mova uma falha de tamanho fixo entre a ponta e o meio da faixa. Compare a forma e o Dice."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 7,
      "titulo": "O que os números do teste escondem",
      "resumo": "Quantos alertas precisam de revisão a cada mil exames?",
      "termos": "Uma equipe recebe a notícia de que um sistema tem 95% de acurácia. Se apenas cinco em cada cem exemplos forem positivos, uma regra que sempre responde “negativo” também acerta 95%. Ela deixa passar todos os positivos. Precisamos enxergar os quatro tipos de resultado. Leia uma coluna de cada vez Em mil exemplos com cem positivos de referência, um modelo sinaliza 90 deles e deixa passar 10. Dos 900 negativos, sinaliza 90 indevidamente e libera 810. Há 90 verdadeiros positivos, 10 falsos negativos, 90 falsos positivos e 810 verdadeiros negativos. A palavra verdadeiro aqui significa concordância com a referência definida. A sensibilidade pergunta quantos positivos foram encontrados, 90 sobre 100. A especificidade pergunta quantos negativos foram reconhecidos, 810 sobre 900. O valor preditivo positivo, ou VPP, pergunta quantos alertas correspondem a positivos, 90 sobre 180. São três perguntas e três denominadores. A acurácia soma os acertos e divide pelo total. O que muda quando o achado é raro Mantenha sensibilidade e especificidade em 90%. Com dez positivos em mil, esperamos nove alertas corretos e 99 falsos alertas. Agora apenas nove em 108 alertas correspondem a positivos. O VPP caiu para cerca de 8,3%. Essa é uma projeção sob taxas fixas, não uma garantia sobre outro serviço. O limiar transforma um escore em ação. Reduzi-lo inclui mais exemplos entre os alertas. Pode reduzir omissões e aumentar a fila de revisão. Um escore de 0,8 não garante probabilidade de 80%. Para interpretar escores como probabilidades, é necessário avaliar a calibração em contexto apropriado. Antes de aceitar uma comparação Pergunte quais equipamentos, populações e períodos estão representados. A mesma regra pode ter desempenho diferente em outro sensor. Compare erros por grupo, tamanhos de amostra e incerteza. Ao comparar leitura com e sem apoio, examine também o comportamento do profissional diante de uma sugestão errada. O laboratório usa três pontos de uma curva ilustrativa, com taxas definidas para dois aparelhos fictícios. Os números são contagens esperadas para mil exames. A escolha de um limiar deve considerar a consequência de perder um caso e a capacidade de revisar alertas. Nenhuma opção é uma recomendação clínica. No aparelho A, use o limiar intermediário e altere a frequência de 10% para 1%. Compare VPP e fila. Repita no aparelho B sem mudar o limiar. Escreva uma mensagem ao serviço com os quatro números, uma explicação do VPP e um motivo para revisar a escolha de limiar. Indique uma condição para suspender a simulação. # Quem entra em cada denominador? # O que uma meta-análise permite prever para a nossa fila? # Um modelo pode ordenar bem e exagerar o risco # Um limiar é também uma decisão de trabalho # Dê tamanho à incerteza Google, Machine Learning Crash Course Classification: Accuracy, recall, precision, and related metrics Büttner et al., 2024 Core outcomes measures in dental computer vision studies (DentalCOMS) Carvalho et al., 2024 Diagnostic accuracy of artificial intelligence for approximal caries on bitewing radiographs: A systematic review and meta-analysis Van Calster et al., 2019 Calibration: the Achilles heel of predictive analytics Hanley e McNeil, 1982 The meaning and use of the area under a receiver operating characteristic (ROC) curve",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "Leia uma coluna de cada vez"
        },
        {
          "id": "2",
          "nome": "O que muda quando o achado é raro"
        },
        {
          "id": "3",
          "nome": "Antes de aceitar uma comparação"
        },
        {
          "id": "limiar",
          "nome": "Limiar e valor preditivo",
          "lab": {
            "titulo": "Limiar e valor preditivo",
            "resumo": "No aparelho A, use o limiar intermediário e altere a frequência de 10% para 1%. Compare VPP e fila. Repita no aparelho B sem mudar o limiar."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    },
    {
      "n": 8,
      "titulo": "Protocolo entre Odontologia e Computação",
      "resumo": "Outra equipe consegue repetir a sua decisão?",
      "termos": "Uma equipe escreve “retirar imagens ruins”. Outra elimina todas as imagens difíceis. Ao avaliar o resultado, o grupo percebe que os casos mais importantes desapareceram. A última oficina transforma decisões vagas em instruções verificáveis. O pacote mínimo para trabalhar juntos Comece por uma ficha de tarefa com usuário, decisão apoiada, unidade, exclusões e condição de interrupção. Adicione um dicionário de dados com nome do campo, tipo, valores permitidos e significado da ausência. Junte exemplos de fronteira, uma tabela de erros e um registro de versões. O pacote didático usa apenas identificadores fictícios. Uma boa pergunta para a Radiologia é “em que situação duas respostas diferentes seriam justificáveis?”. Uma boa pergunta para a Computação é “mostre em qual transformação a região deixou de aparecer”. Um arquivo de exemplo com o resultado esperado costuma esclarecer o que uma reunião deixou implícito. Teste de reprodução cruzada O grupo A entrega a versão 1 ao grupo B. Sem conversar, B aplica as regras aos seis casos da aula 4. A compara as respostas, separando divergência de interpretação, falha técnica e informação ausente. Os grupos discutem apenas depois dessa etapa. Um terceiro leitor pode arbitrar uma dúvida de interpretação quando houver evidência suficiente. Registre uma decisão completa. “S03 foi classificado como ausente na v1. O recorte não continha a região necessária. Na v2 registramos não avaliável e pedimos revisão do recorte. A Computação localizará derivados afetados. A Radiologia verificará a nova versão.” A alteração fica associada aos exemplos que precisam ser revistos. Que evidência ainda falta? Um resultado em dados retrospectivos não mostra como o sistema afeta o trabalho de pessoas. Antes de propor avaliação em serviço, explicite riscos, revisão humana, possibilidade de discordar, registro de incidentes e critérios de suspensão. O DECIDE-AI ajuda a organizar perguntas sobre fatores humanos e utilidade em avaliação clínica inicial. Esta oficina termina com uma proposta de trabalho. Qualquer etapa com pacientes, dados de saúde ou uso assistencial exige análise e autorizações próprias. Compartilhe no repositório aberto somente conteúdo fictício e autorizado. A troca de registros do serviço deve ocorrer em ambiente institucional apropriado, com acesso definido pelos responsáveis. Preencha a ficha com uma situação fictícia ou carregue o exemplo S03. Exporte a versão 1, peça uma leitura independente e gere a segunda versão com a justificativa. Entregue as duas versões e indique qual dúvida foi resolvida. Individualmente, descreva um risco residual e qual evidência faria você rever a decisão. Não inclua dados de pacientes. # Do pedido informal à especificação # Quem responde por cada decisão? # Faça uma revisão que deixe rastros # Separe colaboração científica de transferência de dados # Três perguntas para três tipos de relato # A sugestão corrigiu ou induziu um erro? # Como desenhar a próxima investigação Tejani et al., 2024 Checklist for Artificial Intelligence in Medical Imaging (CLAIM): 2024 Update OMS, 2021 Ethics and governance of artificial intelligence for health Brasil, Lei 13.709/2018 Lei Geral de Proteção de Dados Pessoais Vasey et al., 2022 Reporting guideline for the early stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI Sounderajah et al., 2025 The STARD-AI reporting guideline for diagnostic accuracy studies using artificial intelligence Mertens et al., 2021 Artificial intelligence for caries detection: Randomized trial Yerebairapura Math et al., 2025 Augmented intelligence in oral and maxillofacial radiology: a systematic review",
      "capitulos": [
        {
          "id": "topo",
          "nome": "Introdução"
        },
        {
          "id": "1",
          "nome": "O pacote mínimo para trabalhar juntos"
        },
        {
          "id": "2",
          "nome": "Teste de reprodução cruzada"
        },
        {
          "id": "3",
          "nome": "Que evidência ainda falta?"
        },
        {
          "id": "protocolo",
          "nome": "Oficina de protocolo",
          "lab": {
            "titulo": "Oficina de protocolo",
            "resumo": "Preencha a ficha com uma situação fictícia ou carregue o exemplo S03. Exporte a versão 1, peça uma leitura independente e gere a segunda versão com a justificativa."
          }
        },
        {
          "id": "atividade",
          "nome": "Atividade orientada"
        }
      ]
    }
  ],
  "laboratorios": []
};
