const $=s=>document.querySelector(s), nav=[...document.querySelectorAll('nav a')]
function track(){
const active=nav.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.27).pop()||nav[0]
if(active.classList.contains('active'))return
nav.forEach(a=>a.classList.toggle('active',a===active))
if(innerWidth<=760)$('nav').scrollLeft=active.offsetLeft-18
}
addEventListener('scroll',track)
const colors=['#FDF9EE','#192750','#3456AC','#DCE4F6'],names=['Paper','Ink','Verona','Mist']
function mode(){
let light=document.body.classList.contains('light')
$('#theme').textContent=light?'☾　 Dark mode':'☼　 Light mode'
$('#scale').innerHTML=[72,60,48,36,24,18].map(n=>'<div class="line"><span class="size">'+n+' px</span><img alt="Lettes" width="'+n*392/82+'" src="/logo'+(light?'':'-light')+'.svg"></div>').join('')
}
mode()
$('#theme').onclick=()=>{document.body.classList.toggle('light');mode()}
const rgb=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16))
function lum(c){return rgb(c).reduce((s,n,i)=>s+[.2126,.7152,.0722][i]*((n/255+.055)/1.055)**2.4,0)}
colors.forEach((c,i)=>{
const style='background:'+c+';color:'+colors[[1,0,0,1][i]]
$('#versions').innerHTML+='<div class="tile" style="'+style+'"><img alt="Lettes" src="/logo'+([1,2].includes(i)?'-light':'')+'.svg"></div>'
$('#swatches').innerHTML+='<button style="'+style+'" data-hex="'+c+'"><strong>'+names[i]+'</strong>'+c+'　⧉<br>RGB '+rgb(c).join(' ')+'</button>'
$('.strip').children[i].style=style+';width:'+$('.strip').children[i].textContent
})
for(const [x,y] of [[1,0],[2,0],[1,3],[3,0]]){
const l=[lum(colors[x]),lum(colors[y])]
const r=(Math.max(...l)+.05)/(Math.min(...l)+.05)
$('#ratios').innerHTML+='<div class="line">'+names[x]+' on '+names[y]+'　'+r.toFixed(1)+' ∶ 1　'+(r>=7?'AAA':r>=4.5?'AA':'Avoid')+'</div>'
}
$('input').oninput=e=>{$('.pad').style.setProperty('--size',e.target.value+'px');$('output').textContent=e.target.value+' px'}
let timer
async function copy(value){
try{await navigator.clipboard.writeText(value);$('#toast').textContent='Copied'}catch{$('#toast').textContent='Clipboard unavailable. Use the downloads below.'}
clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2500)
}
$('#swatches').onclick=e=>copy(e.target.closest('button').dataset.hex)
$('#copy').onclick=$('#figma').onclick=async()=>copy(await (await fetch('/board.svg')).text())
for(let name of ['board.svg','logo.svg','logo-light.svg','mark.svg','mark-light.svg','verona.webp','palette.json'])$('#files').innerHTML+='<a class="line" download href="/'+name+'">'+name+'　↓</a>'
track()
