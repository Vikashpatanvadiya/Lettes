import {demo} from './demo.mjs'
import {quotes} from './screens.mjs'
const root=document.querySelector('[data-demo]')
let n=({read:1,club:2,saved:3})[location.hash.slice(1)]||0
let state={saved:[],notes:[[],[],[]],i:0,large:false,night:false}
try{Object.assign(state,JSON.parse(localStorage.getItem('lettes-demo')))}catch{}
let {i,large,night}=state
function render(){
 root.innerHTML=demo(n,i,state.saved,state.notes[i],large,night)
 try{localStorage.setItem('lettes-demo',JSON.stringify({...state,i,large,night}))}catch{}
}
let speech
function stop(){
 if(speech){speech=null;window.speechSynthesis.cancel()}
}
function listen(btn){
 if(!window.speechSynthesis){btn.textContent='Audio unavailable';return}
 if(speech){stop();btn.textContent='▷　Listen';return}
 const voice=speech=new SpeechSynthesisUtterance(quotes[i])
 voice.lang='en-GB';voice.rate=.84
 voice.onend=()=>{if(speech===voice){speech=null;btn.textContent='▷　Listen'}}
 voice.onerror=()=>{if(speech===voice){speech=null;btn.textContent='Audio unavailable'}}
 btn.textContent='■　Stop'
 window.speechSynthesis.speak(voice)
}
window.addEventListener('pagehide',stop)
root.onclick=e=>{
 const b=e.target.closest('[data-action]'),a=b?.dataset.action
 if(!a)return
 if(a==='listen')return listen(b)
 stop()
 if(a.startsWith('read')){i=+a.at(-1);n=1}
 else if(a==='next'||a==='prev')i=(i+(a==='next'?1:2))%3
 else if(a==='size')large=!large
 else if(a==='night')night=!night
 else if(a==='save'){let s=state.saved;state.saved=s.includes(i)?s.filter(x=>x!==i):[...s,i]}
 else n=+a
 render()
 root.querySelector('.content').focus({preventScroll:true})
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
