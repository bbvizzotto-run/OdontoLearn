from pathlib import Path
import json
base=Path(__file__).resolve().parent
out=base.parent
import re
from html import escape

# Formato das fontes: chave | autoria | título | veículo | DOI ou URL | guia.
refs={}
for line in (base/'fontes.txt').read_text().splitlines():
 k,author,title,journal,doi,note=line.split('|')
 assert k not in refs
 url=doi if doi.startswith('https:') else 'https://doi.org/'+doi
 label='Consultar documento' if url==doi else 'DOI '+doi
 refs[k]=(author,title,journal,url,label,note)
def entry(k):
 author,title,journal,url,label,note=map(escape,refs[k])
 return f'<li><strong>{author}</strong> · {title}. <i>{journal}</i>. <a href="{url}" target="_blank" rel="noopener">{label} ↗</a><p>{note}</p></li>'
def plain(k):
 author,title,journal,url,label,note=refs[k]
 return f'{author} · {title}. {journal}. {url} — {note}'

demos=[
 'Parta de 10% e pergunte quantas das fichas com D têm H. Passe para 50%. Destaquem o que permaneceu constante e por que a resposta mudou de 30,8% para 80%.',
 'Sorteiem dois recortes e depois quatro, mantendo 80% no treino. A probabilidade de misturar uma pessoa sobe de 32% para 58,88%. Peça uma alternativa que elimine essa mistura.',
 'Fixem o centro em 108. Comparem larguras 256 e 32, depois desloquem o centro para 180. Os tons podem desaparecer mesmo que os dados de entrada sejam idênticos.',
 'Peçam uma previsão do acordo bruto e do kappa em cada cenário. Comparem os pares positivos antes de comentar o sinal do coeficiente.',
 'Com referência positiva, alternem entre 0,99 e 0,01. Invertam a referência. Peçam uma explicação sobre o peso de um rótulo trocado.',
 'Comparem faixas de dois e dez pixels com o mesmo deslocamento de um pixel. O que precisaríamos conhecer para expressar o erro em milímetros?',
 'Testem os pesos um, nove e quinze. Em qual cenário a equipe ainda tem capacidade para revisar os alertas? Quem definiu a penalidade?',
 'Mantenham o total de acertos finais em 85. Comparem vinte correções e cinco erros novos com quinze correções e nenhum erro novo. Peçam o registro dos casos que pioraram.'
]
oficinas=(base/'oficinas.txt').read_text().strip().split('\n%%\n')
guia='# Guia de aplicação das oficinas\n\nUse as respostas como apoio à discussão após a tentativa independente. Os exercícios usam dados sintéticos. Os resultados de pesquisas estão identificados nos capítulos e nos roteiros.\n\n'
data={}; sources={}; search={}
for n,block in enumerate((base/'aulas.txt').read_text().strip().split('\n%%\n'),1):
 a=block.splitlines()+[None]+oficinas[n-1].splitlines()
 assert len(a)==25
 lines=(base/'estudo'/f'{n:02}.txt').read_text().strip().splitlines()
 goal=lines.pop(0)
 quiz=a[15:17]+[s[1:] for s in lines if s.startswith('+')]
 assert len(quiz)==5 and all(len(q.split('|'))==6 and q.split('|')[4] in ['0','1','2'] for q in quiz)
 used=[]; chapters=[]; spoken=[]; table=[]; talk=[]
 def cite(m):
  k=m.group(1)
  if k not in used: used.append(k)
  author,title,_,url,_,_=map(escape,refs[k])
  return f'<a class="cite" title="{title}" href="{url}" target="_blank" rel="noopener">[{author}]</a>'
 def cited(s):return re.sub(r'\[([a-z]+)\]',cite,escape(s))
 def row(s,tag):
  return '<tr>'+''.join(f'<{tag}>{cited(cell)}</{tag}>' for cell in s)+'</tr>'
 def flush():
  if not table:return
  assert all(len(r)==len(table[0]) for r in table),table
  chapters[-1]+='<div class="datawrap" tabindex="0" role="region" aria-label="Tabela de estudo"><table><thead>'+row(table[0],'th')+'</thead><tbody>'+''.join(row(r,'td') for r in table[1:])+'</tbody></table></div>'
  spoken.extend(' · '.join(r) for r in table)
  table.clear()
 for s in lines:
  op=s[0]; t=s[1:].strip()
  if op!='|':flush()
  if op=='@':
   j=4+3*len(chapters)
   tags=' '.join('['+k+']' for k in t.split(','))
   chapters.append('<p>'+cited(a[j+1])+'</p><p>'+cited(a[j+2]+' '+tags)+'</p>')
   spoken.extend([a[j],a[j+1],a[j+2]])
  elif op=='|': table.append(t.split('|'))
  elif op=='~':
   chapters[-1]+='<section id="sim" aria-label="Experimento interativo"></section>'
   spoken.append('[Demonstração] '+demos[n-1])
  elif op=='?':
   ask,answer=t.split('|')
   chapters[-1]+=f'<details class="reflect"><summary>{cited(ask)}</summary><p>{cited(answer)}</p></details>'
   spoken.extend(['[Aguarde as hipóteses da turma] '+ask,'[Após a tentativa] '+answer])
  elif op=='!':talk.append(t)
  elif op=='+':continue
  elif op=='#':
   chapters[-1]+='<h3>'+cited(t)+'</h3>'
   spoken.append(t)
  elif op=='=':
   chapters[-1]+='<p class="formula">'+cited(t)+'</p>'
   spoken.append(t)
  else:
   chapters[-1]+='<p>'+cited(s)+'</p>'
   spoken.append(s)
 assert len(chapters)==3 and len(talk)>=1 and lines.count('~')==1
 sources[n]=used
 a[20]=[entry(k) for k in used]
 refs_text=[plain(k) for k in used]
 speech=[re.sub(r'\[([a-z]+)\]',lambda m:'('+refs[m.group(1)][0]+')',s) for s in spoken]
 answers=[]
 for i,q in enumerate(quiz,1):
  t,x,y,z,k,f=q.split('|')
  answers.extend([f'{i}. {t}', ' / '.join([x,y,z]),'[Gabarito] '+[x,y,z][int(k)]+'. '+f])
 plan=[
 ['00–15 min · Problema de abertura',a[17],a[3],a[1],goal,'[Ouça duas respostas e peça que identifiquem uma observação e uma inferência.]'],
 ['15–55 min · Leitura guiada e cálculos','[Apresente os três capítulos em sequência. Reserve os últimos minutos de cada parte para a previsão da dupla e a conferência do exemplo.]',*speech],
 ['55–85 min · Laboratório',a[13],'[Registre uma previsão antes de mexer nos controles. Mude um fator por vez e guarde o registro.]',a[18],a[22]],
 ['85–110 min · Discussão e avaliação',a[21],a[23],*talk,'[Resultado esperado da oficina] '+a[24],'[Faça a votação antes de comentar cada resposta.]',*answers],
 ['110–120 min · Fechamento',a[19],'[Oriente a entrega de 30 minutos.]',a[14]],
 ['Referências comentadas',*refs_text]]
 script=f'# Aula {n:02} — {a[0]}\n\nRoteiro para 120 minutos. As instruções entre colchetes orientam a mediação. A tarefa individual ocupa outros 30 minutos.\n\n'
 for tm,*parts in plan:script+='## '+tm+'\n\n'+'\n\n'.join(parts)+'\n\n'
 (out/'roteiros'/f'aula-{n:02}.md').write_text(script)
 guia+=f'## {n:02} — {a[0]}\n\n'+'\n\n'.join([goal,demos[n-1],a[21],a[22],'**Divisão de responsabilidades**',a[23],*talk,'**Resultado para discussão**',a[24],f'[Roteiro com leitura, gabarito e referências](aula-{n:02}.md)'])+'\n\n'
 search[n]=' '.join([s for s in lines if s.startswith('#')]+[refs[k][0]+' '+refs[k][1] for k in used])
 data[n]=a+[chapters,plan,quiz,goal,talk]
assert set(refs)==set().union(*sources.values())
(out/'roteiros'/'Guia_de_aplicacao.md').write_text(guia)
tpl=(base/'modelo.html').read_text().replace('/*LABS*/',(base/'labs.js').read_text()+'\n'+(base/'simuladores.js').read_text()).replace('/*ESTUDO*/',(base/'estudo.css').read_text())
page=tpl.split('</head>')[0].replace('OdontoLearn • IA em radiologia odontológica','Referências • OdontoLearn')
page+='</head><body><main><article><a href="index.html">← OdontoLearn</a><h1>Referências comentadas</h1>'
page+=f'<p>{len(refs)} fontes distribuídas pelas oito aulas. As leituras compartilhadas aparecem em cada aula pertinente. Os links de consulta abrem o documento ou a página do editor.</p><nav>'
page+=''.join(f'<a href="#a{n}">Aula {n:02}</a>' for n in data)+'</nav>'
for n,a in data.items():
 page+=f'<section class="paper bib" id="a{n}"><span class="eyebrow">Aula {n:02}</span><h2>{a[0]}</h2><a href="assistir.html?aula={n}">Estudar a aula →</a><ul class="refs">'+''.join(a[20])+'</ul></section>'
(out/'referencias.html').write_text(page+'</article></main></body></html>')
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
 catalogo['aulas'].append({'n':n,'titulo':a[0],'resumo':a[1],'termos':' '.join(a[3:15]+[search[n]]),'capitulos':caps})
(out/'dados').mkdir(exist_ok=True)
(out/'dados'/'catalogo.js').write_text('window.CATALOGO = '+json.dumps(catalogo,ensure_ascii=False,indent=2)+';\n')

# O player compartilha com o HTML offline os capítulos e as ferramentas.
s=(out/'offline.html').read_text()
s=s.replace('<script>','<script src="dados/catalogo.js"></script><script src="assets/js/progresso.js"></script><script>',1)
s=s.replace("window.addEventListener('hashchange',render);render()", (base/'player.js').read_text())
s=s.replace('</style>','nav .back{color:var(--mint)} header>div{max-width:1250px} nav{gap:5px} @media(max-width:640px){nav a{font-size:.84rem;padding:5px}#full{display:none}}</style>')
(out/'assistir.html').write_text(s)
