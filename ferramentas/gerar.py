from pathlib import Path
import json
base=Path(__file__).resolve().parent
out=base.parent
refs={
'od':['Leitura assistida em radiologia odontológica · revisão sistemática, 2025','https://pubmed.ncbi.nlm.nih.gov/40263038/'],
'who':['OMS · princípios éticos da IA em saúde, 2021','https://www.who.int/news/item/28-06-2021-who-issues-first-global-report-on-ai-in-health-and-six-guiding-principles-for-its-design-and-use'],
'claim':['CLAIM 2024 · referência, anotação e separação de dados','https://pmc.ncbi.nlm.nih.gov/articles/PMC11304031/'],
'dic':['DICOM PS3.15 · perfis de confidencialidade, anexo E','https://dicom.nema.org/Medical/dicom/2026c/output/html/part15.html'],
'lg':['LGPD · Lei 13.709/2018, texto compilado','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm'],
'win':['DICOM PS3.3 · janela e transformação de intensidades','https://dicom.nema.org/medical/dicom/2024e/output/chtml/part03/sect_C.11.2.html'],
'jpeg':['Formatos digitais e diagnóstico em Odontologia · revisão de escopo','https://pmc.ncbi.nlm.nih.gov/articles/PMC11441824/'],
'dental':['DentalCOMS · medidas de resultado na visão computacional odontológica','https://pubmed.ncbi.nlm.nih.gov/39182639/'],
'ml':['Google ML Crash Course · generalização e sobreajuste','https://developers.google.com/machine-learning/crash-course/overfitting?hl=pt-BR'],
'cnn':['Google · redes neurais convolucionais e classificação de imagens','https://developers.google.com/machine-learning/practica/image-classification/convolutional-neural-networks?hl=pt-BR'],
'met':['Google ML Crash Course · métricas de classificação','https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=pt-BR'],
'clin':['DECIDE-AI · avaliação inicial, segurança e fatores humanos','https://www.bmj.com/content/377/bmj-2022-070904']}
oficinas=(base/'oficinas.txt').read_text().strip().split('\n%%\n')
guia='# Guia de aplicação das oficinas\n\nUse as respostas como apoio à discussão após a tentativa independente. Os dados são sintéticos.\n\n'
data={}
for n,block in enumerate((base/'aulas.txt').read_text().strip().split('\n%%\n'),1):
 a=block.splitlines(); assert len(a)==21,(n,len(a))
 a[-1]=[refs[k] for k in a[-1].split(',')]
 a+=oficinas[n-1].splitlines()
 assert len(a)==25
 guia+=f'## {n:02} — {a[0]}\n\n'+a[21]+'\n\n'+a[22]+'\n\n**Divisão de responsabilidades**\n\n'+a[23]+'\n\n**Resultado para discussão**\n\n'+a[24]+'\n\n'
 data[n]=a
 script=f'# Aula {n:02} — {a[0]}\n\nRoteiro de leitura e mediação para 120 minutos. Leia as falas em voz alta e use os intervalos para discussão e prática. Os trechos entre colchetes são orientações para quem conduz.\n\n'
 for tm,t in [('00–15 min',a[17]+'\n\n'+a[3]+'\n\n'+a[1]+'\n\n[Ouça duas respostas e registre as diferenças.]'),('15–40 min','\n\n'.join(a[4:13])),('40–80 min',a[13]+'\n\n[Peça uma previsão, demonstre e deixe as duplas repetirem.]\n\n'+a[18]+'\n\n'+a[22]),('80–110 min', a[21]+'\n\n'+a[23]+'\n\n[Resultado esperado] '+a[24]+'\n\n[Discuta em grupo. Leia as alternativas antes de revelar a explicação.]\n\n'+'\n\n'.join(q.split('|')[0]+'\n\n'+' / '.join(q.split('|')[1:4])+'\n\n[Gabarito] '+q.split('|')[1+int(q.split('|')[4])]+'. '+q.split('|')[5] for q in a[15:17])),('110–120 min',a[19]+'\n\n[Oriente a tarefa de 30 minutos.]\n\n'+a[14])]:
  script+='## '+tm+'\n\n'+t+'\n\n'
 (out/'roteiros'/f'aula-{n:02}.md').write_text(script)
(out/'roteiros'/'Guia_de_aplicacao.md').write_text(guia)
tpl=(base/'modelo.html').read_text().replace('/*LABS*/',(base/'labs.js').read_text())
for n in range(9):
 subset={n:data[n]} if n else data
 html=tpl.replace('/*DADOS*/',json.dumps(subset,ensure_ascii=False)).replace('/*AVULSA*/',str(n))
 path=out/'aulas'/f'aula-{n:02}.html' if n else out/'offline.html'
 path.write_text(html)

# Catálogo do menu e IDs estáveis dos links do Moodle.
catalogo={'modulos':[{'id':'dados','titulo':'Da pergunta à anotação','aulas':[1,2,3,4]},
                     {'id':'modelos','titulo':'Do treino à decisão','aulas':[5,6,7,8]}],
          'aulas':[], 'laboratorios':[]}
ids=['tarefas','amostra','imagem','leitores','treino','mascaras','limiar','protocolo']
for n,a in data.items():
 caps=[{'id':'topo','nome':'Introdução'}]
 caps.extend({'id':str(i+1),'nome':a[j]} for i,j in enumerate([4,7,10]))
 caps.extend([{'id':ids[n-1],'nome':a[2],'lab':{'titulo':a[2],'resumo':a[13]}},
              {'id':'atividade','nome':'Atividade orientada'}])
 catalogo['aulas'].append({'n':n,'titulo':a[0],'resumo':a[1],'termos':' '.join(a[3:15]),'capitulos':caps})
(out/'dados').mkdir(exist_ok=True)
(out/'dados'/'catalogo.js').write_text('window.CATALOGO = '+json.dumps(catalogo,ensure_ascii=False,indent=2)+';\n')

# O player compartilha com o HTML offline os capítulos e as ferramentas.
s=(out/'offline.html').read_text()
s=s.replace('<script>','<script src="dados/catalogo.js"></script><script src="assets/js/progresso.js"></script><script>',1)
s=s.replace("window.addEventListener('hashchange',render);render()", (base/'player.js').read_text())
s=s.replace('</style>','nav .back{color:var(--mint)} header>div{max-width:1250px} nav{gap:5px} @media(max-width:640px){nav a{font-size:.84rem;padding:5px}#full{display:none}}</style>')
(out/'assistir.html').write_text(s)
