const $=s=>document.querySelector(s)
let tid
async function copy(t){
try{await navigator.clipboard.writeText(t);$('#toast').textContent='Copied'}catch{$('#toast').textContent='Use the files in Exports'}
clearTimeout(tid);tid=setTimeout(()=>$('#toast').textContent='',1800)
}
document.querySelectorAll('[data-hex]').forEach(b=>b.onclick=()=>copy(b.dataset.hex))
$('#figma').onclick=async()=>copy(await (await fetch('/board.svg')).text())
$('input[type=range]').oninput=e=>$('.sample').style.fontSize=e.target.value+'px'
const links=[...document.querySelectorAll('nav a')]
function track(){
let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()||links[0]
if(!active.classList.contains('current')){
links.forEach(a=>a.classList.toggle('current',a===active))
$('nav').scrollLeft=active.offsetLeft-30
}}
addEventListener('scroll',track);track()
document.querySelectorAll('.trip .phone').forEach((phone,i)=>{
const a=document.createElement('a')
a.href='https://lettes-reading-club.vercel.app/app/#'+['today','read','club'][i]
a.setAttribute('aria-label','Open '+['Today','Read','Club'][i]+' demo')
a.style='position:absolute;inset:0;z-index:1'
phone.querySelectorAll('button,input').forEach(b=>b.tabIndex=-1)
phone.append(a)
})
