// Experiências quantitativas. Todos os dados e cenários são didáticos.
function simulate(n){
 const model=[
  null,
  ['O que muda com a frequência inicial?',[['Fichas com H em cada 100',1,99,10]],([h])=>{
   const a=8*h,b=2*(100-h)
   return [pct(a/(a+b))+' das fichas com D têm H', [['Com H e D',a],['Sem H, com D',b]],'Em 1.000 fichas, '+(a+b)+' apresentam D. Mantivemos P(D dado H) em 80% e P(D sem H) em 20%.']
  }],
  ['Sorteio por arquivo',[['Treino (%)',5,95,80],['Arquivos por pessoa',1,12,2]],([p,k])=>{
   p/=100;let train=p**k,test=(1-p)**k,mix=Math.max(0,1-train-test)
   return [pct(mix)+' de probabilidade de mistura',[['Só treino',train*100],['Mistura',mix*100],['Só teste',test*100]],'Distribuição esperada por 100 pessoas. Se sortearmos a pessoa uma única vez, todos os seus derivados ficam juntos.']
  }],
  ['Janela e saturação',[['Centro',0,255,108],['Largura',2,512,256]],([c,w])=>{
   let tone=x=>Math.round(255*Math.max(0,Math.min(1,(x-c)/w+.5))),a=tone(104),b=tone(112)
   return ['Diferença exibida de '+(b-a)+' níveis',[['104 → '+a,a],['112 → '+b,b]],a===b?'As duas intensidades são indistinguíveis na saída.':'Os retângulos mostram os tons da exportação em oito bits.',`<div class="swatch" aria-hidden="true"><span style="background:rgb(${a},${a},${a})"></span><span style="background:rgb(${b},${b},${b})"></span></div>`]
  }],
  ['Acordo entre dois leitores',[['Ambos positivos',0,100,45],['Só A positivo',0,100,5],['Só B positivo',0,100,5],['Ambos negativos',0,100,45]],([a,b,c,d])=>{
   let N=a+b+c+d
   if(!N)return ['Sem pares completos',[],'Defina ao menos uma leitura.']
   let po=(a+d)/N,pe=((a+b)*(a+c)+(c+d)*(b+d))/N**2
   return ['κ '+(pe===1?'indefinido':'= '+fmt((po-pe)/(1-pe),3)),[['Acordo observado (%)',100*po],['Esperado (%)',100*pe]],N+' pares completos. '+a+' pares positivos e '+d+' negativos em comum.'+(pe===1?' Não há margem de ganho sobre o acordo esperado.':'')]
  },['Positivos raros',[0,5,5,90]]],
  ['Perda de um exemplo',[['Probabilidade prevista (%)',1,99,60],['Referência (0 ou 1)',0,1,1]],([p,y])=>{
   p/=100
   let pos=-Math.log(p),neg=-Math.log(1-p)
   return ['Perda = '+fmt(y?pos:neg,3),[['Se positivo',pos],['Se negativo',neg]],'Com corte em 0,50 o modelo '+(Number(p>=.5)===y?'acerta':'erra')+' a classe. Compare o valor da perda ao mover o controle dentro da mesma classe prevista.']
  }],
  ['Sobreposição de duas faixas',[['Largura em pixels',1,16,2],['Deslocamento em pixels',0,16,1]],([w,d])=>{
   let common=Math.max(0,w-d),union=2*w-common
   return ['Dice '+fmt(common/w,3)+' · IoU '+fmt(common/union,3),[['Colunas comuns',common],['Colunas na união',union]],'Verde indica a referência e amarelo a previsão. As faixas têm o mesmo comprimento.',`<div class="strips" aria-hidden="true"><i style="width:${w*3}%"></i><i style="width:${w*3}%;left:${3*d}%"></i></div>`]
  }],
  ['Quanto pesa uma omissão?',[['Peso relativo de um falso negativo',1,25,9]],([w])=>{
   let a=180+5*w,b=45+20*w
   return [a===b?'Penalidades iguais':'Menor penalidade na opção '+(a<b?'A':'B'),[['A · 275 alertas',a],['B · 125 alertas',b]],'A soma 180 + 5 × '+w+'. B soma 45 + 20 × '+w+'. As barras mostram penalidades em unidades fictícias.']
  }],
  ['Cem decisões antes e depois',[['Erros corrigidos entre 30 erros iniciais',0,30,20],['Novos erros entre 70 acertos iniciais',0,70,5]],([c,e])=>{
   return ['De 70 para '+(70+c-e)+' acertos em 100',[['Manteve acerto',70-e],['Corrigiu',c],['Passou a errar',e],['Manteve erro',30-c]],'Saldo de '+(c-e)+' pontos percentuais. '+(c+e)+' decisões mudaram. Inspecione os '+e+' erros novos.']
  },['Mesmo saldo, sem erros novos',[15,0]]]
 ][n]
 function fmt(v,k){return v.toLocaleString('pt-BR',{maximumFractionDigits:k,minimumFractionDigits:k})}
 const [title,fields,calc,other]=model,box=$('sim')
 box.innerHTML=`<small>Experimento · dados sintéticos</small><h3>${title}</h3><div class="pair">${fields.map(([label,min,max,val])=>`<label>${label} <output>${val}</output><input type="range" min="${min}" max="${max}" value="${val}"></label>`).join('')}</div><div class="row"><button type="button">Restaurar</button>${other?`<button type="button">${other[0]}</button>`:''}</div><div id="outcome" aria-live="polite"></div>`
 const inputs=[...box.querySelectorAll('input')]
 function update(){
  let values=inputs.map(x=>{x.previousElementSibling.textContent=x.value;return Number(x.value)})
  let [result,list,desc,art='']=calc(values),scale=({2:100,3:255,4:100,5:4.61,8:100})[n]||Math.max(1,...list.map(r=>r[1]))
  $('outcome').innerHTML=`<strong>${result}</strong>${art}${list.map(([key,val])=>`<div class="meter">${key}<b>${val.toLocaleString('pt-BR',{maximumFractionDigits:3})}</b><span><i style="width:${100*val/scale}%"></i></span></div>`).join('')}<p>${desc}</p>`
 }
 box.oninput=update
 box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{inputs.forEach((x,j)=>x.value=i?other[1][j]:fields[j][3]);update()})
 update()
}
