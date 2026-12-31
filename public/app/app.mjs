import {screen} from './screens.mjs'
const root=document.querySelector('.appwrap')
let n=({read:1,club:2,saved:3})[location.hash.slice(1)]||0,i=0,large=false
let state={saved:[],notes:[[],[],[]]}
try{state=JSON.parse(localStorage.getItem('lettes-demo'))||state}catch{}
function render(){
root.innerHTML=screen(n,i,state.saved,state.notes[i],large)
try{localStorage.setItem('lettes-demo',JSON.stringify(state))}catch{}
}
root.onclick=e=>{
const a=e.target.closest('[data-action]')?.dataset.action
if(!a)return
if(a.startsWith('read')){i=+a.at(-1);n=1}
else if(a==='next'||a==='prev')i=(i+(a==='next'?1:2))%3
else if(a==='size')large=!large
else if(a==='save'){let s=state.saved;state.saved=s.includes(i)?s.filter(x=>x!==i):[...s,i]}
else n=+a
render()
}
root.onsubmit=e=>{
e.preventDefault()
let t=root.querySelector('input').value.trim()
if(!t)return
state.notes[i].push(t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'))
render()
root.querySelector('input').scrollIntoView({block:'nearest'})
}
render()
