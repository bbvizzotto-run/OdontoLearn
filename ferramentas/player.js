// O leitor usa a mesma aula autocontida e aceita links no formato do VideoLab.
const params = new URLSearchParams(location.search)
const lesson = window.CATALOGO.aulas.find(a=>a.n===Number(params.get('aula'))) || window.CATALOGO.aulas[0]
const capLab = lesson.capitulos.find(c=>c.lab).id
const originPage = {labs:'laboratorios'+(CATALOGO.modulos.some(m=>m.id===params.get('mod'))?'/'+params.get('mod'):''),roteiros:'roteiros',busca:'busca'}[params.get('de')] || 'aula/'+lesson.n
const returnURL = 'index.html#/'+originPage
const target = params.get('lab') ? capLab : params.get('modo')==='roteiro'?'roteiro':params.get('modo')==='pratica'?'atividade':params.get('cap')||'topo'
function goChapter(id){
  const {n}=lesson
  if(id===capLab)return url(n,'lab')
  if(id==='atividade')return url(n,'pratica')
  if(id==='roteiro')return url(n,'roteiro')
  return url(n)+(['1','2','3'].includes(id)?'/'+id:'')
}
function setChapter(id){
  if(id==='roteiro')return
  Progresso.marcar(lesson.n,id)
  Progresso.posicao(lesson.n,id)
}
function player(){
 let id=location.hash.split('/'),mode=id[1]
 if(Number(id[2])!==lesson.n||!['aula','lab','pratica','roteiro'].includes(mode)){
  location.replace(goChapter(target));return
 }
 render()
 const n=lesson.n
 const chapter=mode==='lab'?capLab:mode==='pratica'?'atividade':mode==='roteiro'?'roteiro':(['1','2','3'].includes(id[3])?id[3]:'topo')
 setChapter(chapter)
 const q=new URLSearchParams({aula:n})
 if(chapter===capLab)q.set('lab',capLab)
 else if(chapter==='roteiro')q.set('modo','roteiro')
 else if(chapter!=='topo')q.set('cap',chapter)
 if(params.has('mod'))q.set('mod',params.get('mod'))
 if(params.has('de'))q.set('de',params.get('de'))
 try{history.replaceState(null,'','?'+q+location.hash)}catch{}
 $('nav').innerHTML=`<a class="back" href="${returnURL}">‹ Voltar</a><a href="index.html#/">Aulas</a>${n>1?`<a href="assistir.html?aula=${n-1}" aria-label="Aula anterior">← Anterior</a>`:''}${n<8?`<a href="assistir.html?aula=${n+1}">Próxima →</a>`:''}${document.fullscreenEnabled?'<button type="button" id="full">Tela cheia</button>':''}`
 document.querySelector('.logo').href='index.html#/'
 if($('full')){
  const update=()=>$('full').textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia'
  update();document.onfullscreenchange=update
  $('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').textContent='Indisponível'}}
 }
}
let timer
addEventListener('scroll',()=>{
 clearTimeout(timer)
 timer=setTimeout(()=>{
   if(!location.hash.startsWith('#/aula/'))return
   let active='topo'
   for(const i of [1,2,3]){
     let h=$('c'+i)
     if(h && h.getBoundingClientRect().top<=innerHeight*.27)active=String(i)
   }
   setChapter(active)
 },170)
},{passive:true})
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||document.fullscreenElement||e.target.closest('input,textarea,select,button[role="slider"]'))return
 if(e.key==='Escape'){e.preventDefault();location.href=returnURL}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  let links=[...document.querySelectorAll('.tabs a')]
  let i=links.findIndex(a=>a.classList.contains('primary'))+(e.key==='ArrowRight'?1:-1)
  if(links[i]){e.preventDefault();location.hash=links[i].hash}
 }
})
window.addEventListener('hashchange',player)
if(!location.hash)location.replace(goChapter(target))
else player()
