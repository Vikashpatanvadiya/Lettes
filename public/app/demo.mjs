import {screen,quotes} from './screens.mjs'
export function demo(n,i=0,saved=[],mine=[],large=false,night=false){
 let html=screen(n,i,saved,mine,large)
 const clip=quotes[i].split('?')[0]+'?'
 if(n===0)html=html.replace(/<h3>Welcome.*?class="meter">/,'<div class="row"><small class="red">Today　 /　 Day 04</small><small>Romeo &amp; Juliet</small></div><div class="daily"><img src="/cafe.webp" alt="Reading Romeo and Juliet"><div><small>Act II　 /　 Scene II</small><h3>The balcony</h3></div></div><div class="row"><b>Today’s reading</b><small>'+(i+1)+' of 3 passages</small></div><div class="meter">').replace('28%',Math.round((i+1)*100/3)+'%').replace('Act II, Scene II · The balcony',clip).replace('Elena left a note',i===0?'Elena left a note':'Elena’s thoughts').replace('The balcony scene','Passage '+(i+1))
 if(n===1)html=html.replace('<blockquote','<div class="voice"><button data-action="listen">▷　Listen</button><button data-action="night">'+(night?'☼　Day':'☾　Night')+'</button></div><blockquote').replace('class="link"', 'class="link red"')
 if(n===2)html=html.replace('<small>Sample discussion','<button class="return" data-action="1">← Return to passage '+(i+1)+'</button><br><small>Sample discussion')
 if(n===3)html=html.replace('<h3>Saved passages</h3>','<div class="shelf"><img src="/book.webp" alt=""><div><small>My collection</small><h3>Saved lines</h3><p>'+saved.length+' of 3 passages</p></div></div>')
 return html.replace('class="phone"','class="phone enhanced'+(night?' midnight':'')+'"').replace('class="content"','class="content" tabindex="-1"').replace('data-action="size"','aria-label="Change text size" data-action="size"').replace('data-action="prev"','aria-label="Previous passage" data-action="prev"').replace('data-action="next"','aria-label="Next passage" data-action="next"')
}
