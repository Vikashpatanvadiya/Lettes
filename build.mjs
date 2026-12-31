import {website,modal,waitlist} from './site.mjs'
import {demo} from './public/app/demo.mjs'
import fs from 'node:fs'
import {screen} from './public/app/screens.mjs'
const write=(f,t)=>fs.writeFileSync('public/'+f,t)
const read=f=>fs.readFileSync('public/'+f,'utf8')
const logo='<img class="logo" alt="Lettes" src="/logo.svg">'
const photo='<img class="photo" src="/book.webp" alt="Concept edition of Romeo and Juliet in red cloth">'
const guide='https://lettes-brand-guide.vercel.app/'
const web='https://lettes-reading-club.vercel.app/'
const dots='<span class="dots"></span>'
const meta=(x,y)=>'<div class="meta rule">'+x+'<div class="hatch"></div>'+y+'</div>'
const head=t=>'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Lettes — '+t+'</title><link rel="icon" href="/mark-red.svg"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/app/app.css"><body>'
const footer='<div class="foot rule">'+logo+'<span>Independent design concept</span><a class="link" href="'+guide+'">Brand guidelines ↗</a></div>'
const landing=website({logo,dots,photo,meta,footer})
const extra='<link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/app/extra.css">'
const reader='<script type="module" src="/app/app.mjs"></script>'
write('index.html',head('Reading Club')+extra+landing+modal+'<script src="/site.js"></script>'+reader+'</body></html>')
write('app/index.html',head('Reader demo')+extra+'<div class="dark dotted"><div class="bar appbar"><a href="/"><img class="logo" src="/logo-light.svg" alt="Lettes"></a><a href="/">Exit demo ×</a></div><main class="appwrap" data-demo></main></div><script type="module" src="/app/app.mjs"></script></body></html>')
const names=['Foundation','Marks','Color palette','Typography','Tone of voice','Graphic language','Applications','Exports']
const id=i=>names[i].toLowerCase().replaceAll(' ','-')
const title=(i,t)=>'<section id="'+id(i)+'"><div class="rule gtitle"><small>0'+(i+1)+'　 /　 '+names[i]+'</small><h2>'+t+'</h2></div>'
const pair=(a,b)=>'<div class="duo rule"><div class="pad">'+a+'</div><div class="pad">'+b+'</div></div>'
const colors=['#E1251B','#0D0D0E','#FDFBF7']
write('palette.json',JSON.stringify({red:colors[0],ink:colors[1],paper:colors[2]}))
const art=read('logo.svg').split('><path').slice(1).join('><path').replace('</svg>','')
write('board.svg','<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560"><rect width="900" height="560" fill="#FDFBF7"/><g fill="#0D0D0E" transform="translate(254 129)"><path'+art+'</g>'+colors.map((c,i)=>'<rect x="'+i*300+'" y="340" width="300" height="220" fill="'+c+'"/><text font-family="Arial" x="'+(i*300+24)+'" y="524" fill="'+(i===2?colors[1]:colors[2])+'">'+c+'</text>').join('')+'</svg>')
const parts=[
`<section id="foundation"><div class="split hero"><div class="intro"><div class="row"><small>Identity manual　 /　 01</small>${dots}</div><h1>Lettes<br>Brand<br>Guidelines</h1><small>Reading club　 /　 Print + digital</small></div>${photo}</div>${pair('<h3>The reader comes first.</h3>','<p>A book moves between a shelf, a bag and a conversation. Lettes follows the reader across all three. A bright red cover catches the eye in print. The same red marks the next action on screen.</p>')}</section>`,
title(1,'The signature')+`<div class="duo rule"><div class="plate">${logo}<small>01　 /　 Primary</small></div><div class="plate dark"><img src="/logo-light.svg" alt="Lettes"><small>02　 /　 Reverse</small></div></div>
${meta('Construction','H = symbol height')}<div class="duo rule"><div class="plate gridpaper"><img src="/mark-red.svg" style="width:28%" alt="Heart above a page"></div><div class="copy"><h3>Two readers, one page.</h3><p>The arches meet above a shared baseline. Allow half the symbol height on each side. Keep the gap before the L at 0.55 H.</p></div></div>
${meta('Logotype scale','Minimum width 96 px')}${[72,48,32,21].map(n=>'<div class="scale"><small>'+n+' px</small><img src="/logo.svg" width="'+Math.round(n*392/82)+'" alt="Lettes"></div>').join('')}</section>`,
title(2,'Three inks')+'<div class="trio rule">'+colors.map((c,i)=>'<button class="swatch" data-hex="'+c+'" style="background:'+c+';color:'+(i===2?colors[1]:colors[2])+'"><span>'+['Lettes Red','Ink','Paper'][i]+'</span><small>'+c+'　⧉<br>RGB '+['225 37 27','13 13 14','253 251 247'][i]+'</small></button>').join('')+'</div>'+pair('<h3>Red marks the next step.</h3>','<p>Keep long passages in Ink on Paper. Reserve red for the signature, active chapter and primary action. Select a swatch to copy its value.</p>')+'</section>',
title(3,'Type specimens')+`<div class="pad rule"><small>Overused Grotesk　 /　 Semibold</small><div class="sample big" contenteditable="plaintext-only">Read the book.<br>Meet the club.</div><label>Preview size　<input type="range" min="32" max="92" value="72"></label></div>${pair('<small>Geist　 /　 Regular</small><div style="font-size:26px;margin-top:28px" contenteditable="plaintext-only">Which line stayed with you?</div>','<small>Geist Mono　 /　 Regular</small><div class="tag" style="margin-top:28px">Act II　 /　 Scene II　 /　 04 of 14</div>')}</section>`,
title(4,'A seat at the table')+pair('<small>Invite a reply</small><h3>Which line would you read out loud?</h3>','<p>Ask about a moment in the scene. Leave room for two readers to disagree. Skip abstract prompts like “Share your insights.”</p>')+pair('<small>Welcome someone back</small><h3>We left you at the balcony.</h3>','<p>Give the reader a place to return to. A scene name says more than a completion percentage.</p>')+'</section>',
title(5,'The three dots')+`<div class="duo rule"><div class="plate dark dotted"><span class="dots" style="transform:scale(7)"></span></div><div class="copy"><h3>A pause in the story.</h3><p>The three dots on the cover carry into chapter labels and section breaks. Keep the dots equal in size and evenly spaced. Use the line grid to align text with the edge of the book.</p></div></div></section>`,
title(6,'From print to pocket')+`<div class="duo rule">${photo}<div class="letter"><img src="/mark-light.svg" alt=""><h2>Meet me<br>at the<br>balcony.</h2><small>Lettes　 /　 Club invitation</small></div></div>${meta('Reading app','Today　 /　 Read　 /　 Club')}<div class="trip dark dotted">${[0,1,2].map(n=>screen(n)).join('')}</div></section>`,
title(7,'Concept files')+[['Full kit','lettes-kit.zip'],['Vector board for Figma','board.svg'],['Primary signature','logo.svg'],['Red symbol','mark-red.svg'],['Color tokens','palette.json'],['Hardcover artwork','book.webp']].map(([name,f])=>'<a class="row rule download" download href="/'+f+'">'+name+'<small>'+f.split('.').pop()+' ↓</small></a>').join('')+'<button class="row rule download" id="figma">Copy SVG board for Figma　⧉</button><button class="row rule download" onclick="print()">Print or save PDF　↗</button><p class="pad">Independent design proposal. Replace provisional marks with licensed masters before production.</p></section>']
const top=`<header class="bar"><a href="#foundation">${logo}</a><small class="hide">Visual identity　 /　 Edition 01</small><a class="cta" href="/lettes-kit.zip" download>Get assets ↓</a></header><nav>${names.map((x,i)=>'<a href="#'+id(i)+'">'+x+'</a>').join('')}</nav>`
write('brand/index.html',head('Brand Guidelines')+'<div class="shell guide">'+top+parts.join('')+'<div class="foot rule">'+logo+'<a href="'+web+'">View website ↗</a></div></div><output id="toast"></output><script src="/brand/guide.js"></script></body></html>')
if(process.argv.includes('--figma')){
let frame=(name,html,w=1440)=>'<div class="artboard" aria-label="'+name+'" style="width:'+w+'px;background:#fdfbf7">'+html+'</div>'
let html=head('Design boards').replace(/<link[^>]+>/g,'')+'<style>'+read('style.css')+read('app/app.css')+read('site.css')+read('app/extra.css')+'.shell{margin:0 auto}.guide nav{position:static}.phone{box-sizing:border-box}</style>'+frame('Waitlist',waitlist,1100)+frame('Website',landing)+[0,1,2,3].map(n=>frame(['Today','Read','Club','Saved'][n],demo(n,0,[0]),364)).join('')+frame('Night',demo(1,1,[],[],false,true),364)+frame('Review',modal.replace('<dialog','<dialog open style="position:static;margin:0"'),500)+'</body></html>'
html=html.replace(/\/(\w[\w-]*\.(svg|webp|woff2))/g,(_,f,ext)=>'data:'+({svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'})[ext]+';base64,'+fs.readFileSync('public/'+f).toString('base64'))
fs.writeFileSync('/tmp/lettes-frames.html',html)
}
