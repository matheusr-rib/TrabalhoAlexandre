const alunos=[]

function resultado(m){return m>=6?"Aprovado":"Reprovado"}

function render(lista){
  const tb=document.getElementById("tbody")
  tb.innerHTML=""
  lista.forEach((a,i)=>{
    const tr=document.createElement("tr")
    tr.innerHTML=`<td>${i+1}</td><td>${a.nome}</td><td>${a.ra}</td><td>${a.idade}</td><td>${a.sexo}</td><td>${a.media.toFixed(1)}</td><td>${a.resultado}</td>`
    tb.appendChild(tr)
  })
}

function cmpNomeAsc(a,b){
  const x=a.nome.toLowerCase(),y=b.nome.toLowerCase()
  if(x<y)return -1
  if(x>y)return 1
  return 0
}
function cmpRAAsc(a,b){
  const x=parseInt(a.ra,10)||0,y=parseInt(b.ra,10)||0
  return x-y
}
function cmpRADesc(a,b){return -cmpRAAsc(a,b)}

function bubbleSort(arr,cmp){
  const a=arr.slice()
  let n=a.length, trocou=true
  while(trocou){
    trocou=false
    for(let i=1;i<n;i++){
      if(cmp(a[i-1],a[i])>0){
        const t=a[i-1];a[i-1]=a[i];a[i]=t;trocou=true
      }
    }
    n--
  }
  return a
}

function selectionSort(arr,cmp){
  const a=arr.slice()
  for(let i=0;i<a.length-1;i++){
    let m=i
    for(let j=i+1;j<a.length;j++){
      if(cmp(a[j],a[m])<0)m=j
    }
    if(m!==i){const t=a[i];a[i]=a[m];a[m]=t}
  }
  return a
}

function mergeSort(arr,cmp){
  if(arr.length<=1)return arr.slice()
  const m=Math.floor(arr.length/2)
  const e=mergeSort(arr.slice(0,m),cmp)
  const d=mergeSort(arr.slice(m),cmp)
  const r=[]
  let i=0,j=0
  while(i<e.length&&j<d.length){
    if(cmp(e[i],d[j])<=0){r.push(e[i]);i++}else{r.push(d[j]);j++}
  }
  while(i<e.length){r.push(e[i]);i++}
  while(j<d.length){r.push(d[j]);j++}
  return r
}

function cadastrar(){
  const nome=document.getElementById("nome").value.trim()
  const ra=document.getElementById("ra").value.trim()
  const idade=parseInt(document.getElementById("idade").value,10)
  const sexo=document.getElementById("sexo").value
  const media=parseFloat(document.getElementById("media").value)
  if(!nome||!ra||!Number.isFinite(idade)||!sexo||!Number.isFinite(media))return
  alunos.push({nome,ra,idade,sexo,media,resultado:resultado(media)})
  render(alunos)
}

function exemplo(){
  const e=[
    {nome:"Ana",ra:"20250010",idade:20,sexo:"F",media:7.8},
    {nome:"Bruno",ra:"20250004",idade:22,sexo:"M",media:5.9},
    {nome:"Carla",ra:"20250021",idade:19,sexo:"F",media:8.5},
    {nome:"Diego",ra:"20250003",idade:24,sexo:"M",media:6.0},
    {nome:"Erika",ra:"20250018",idade:21,sexo:"F",media:9.3},
    {nome:"Felipe",ra:"20250012",idade:23,sexo:"M",media:4.7},
    {nome:"Giovana",ra:"20250001",idade:20,sexo:"F",media:6.4},
    {nome:"Hugo",ra:"20250030",idade:25,sexo:"M",media:5.5},
    {nome:"Icaro",ra:"20250015",idade:22,sexo:"M",media:7.1},
    {nome:"Joana",ra:"20250007",idade:19,sexo:"F",media:6.9}
  ]
  alunos.length=0
  e.forEach(x=>alunos.push({...x,resultado:resultado(x.media)}))
  render(alunos)
}

function limpar(){
  alunos.length=0
  render(alunos)
}

function relatorioNomeCrescente(){render(mergeSort(alunos,cmpNomeAsc))}
function relatorioRADecrescente(){render(selectionSort(alunos,cmpRADesc))}
function relatorioAprovadosPorNome(){
  const ap=alunos.filter(a=>a.resultado==="Aprovado")
  render(bubbleSort(ap,cmpNomeAsc))
}

function buscaSequencial(){
  const alvo=document.getElementById("raSeq").value.trim()
  for(let i=0;i<alunos.length;i++){
    if(alunos[i].ra===alvo){render([alunos[i]]);return}
  }
  render([])
}

function buscaBinaria(){
  const alvo=document.getElementById("raBin").value.trim()
  const base=mergeSort(alunos,cmpRAAsc)
  let i=0,f=base.length-1,x=parseInt(alvo,10)
  while(i<=f){
    const m=Math.floor((i+f)/2),v=parseInt(base[m].ra,10)
    if(v===x){render([base[m]]);return}
    if(v<x)i=m+1;else f=m-1
  }
  render([])
}

window.addEventListener("DOMContentLoaded",()=>{
  document.getElementById("btnCadastrar").addEventListener("click",cadastrar)
  document.getElementById("btnExemplo").addEventListener("click",exemplo)
  document.getElementById("btnLimpar").addEventListener("click",limpar)
  document.getElementById("btnNomeCrescente").addEventListener("click",relatorioNomeCrescente)
  document.getElementById("btnRADecrescente").addEventListener("click",relatorioRADecrescente)
  document.getElementById("btnAprovadosNome").addEventListener("click",relatorioAprovadosPorNome)
  document.getElementById("btnBuscaSeq").addEventListener("click",buscaSequencial)
  document.getElementById("btnBuscaBin").addEventListener("click",buscaBinaria)
  render(alunos)
})
