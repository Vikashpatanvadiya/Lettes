import {demo} from './public/app/demo.mjs'
export const waitlist=`<section id="join" class="dark rule invite">
<div class="tag"><i></i> 04　 —　 JOIN</div>
<h2>Become one of the 100<br>Founding Members.</h2>
<p>Join the waitlist and help shape the first Lettes reading club.</p>
<form id="wait">
<label>Full name<input required autocomplete="name" maxlength="80" pattern=".*\\S.*" id="person"></label>
<label>Email<input required autocomplete="email" type="email" maxlength="180" id="email"></label>
<label>Age <span>Optional</span><input type="number" min="1" max="120" id="age" inputmode="numeric"></label>
<label><input type="checkbox" id="founder">I want to be a Founding Member</label>
<label><input type="checkbox" id="lab">I want to join the reading lab</label>
<label><input type="checkbox" required><span>I agree to share my details with Lettes and accept the <a href="https://lettescompany.com/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="https://lettescompany.com/termini" target="_blank" rel="noopener">Terms and Conditions</a>.</span></label>
<button class="cta hot">Join the waitlist <span>→</span></button>
<p>Review your request, then send it to Sara on HelpBnk or by email. This demo doesn’t store your form details.</p>
</form></section>`
export const modal=`<dialog id="review"><div class="row"><small>Lettes　 /　 Waitlist</small><button aria-label="Close" id="dismiss">×</button></div><h3>Send your request</h3><p>Nothing has been sent yet. Copy your message, sign in to HelpBnk and paste it into a DM to Sara Luz (@saraluz). If messaging isn’t available, use email.</p><textarea readonly aria-label="Your waitlist request"></textarea><div id="status" role="status"></div><button id="copy" class="cta hot">Copy message</button><a id="profile" class="cta" href="https://helpbnk.com/@saraluz/" target="_blank" rel="noopener noreferrer">Open Sara’s HelpBnk ↗</a><a class="link" id="mail">Open email draft instead ↗</a><p>Recipient · info@lettescompany.com</p><button id="edit" class="link">Edit details</button></dialog>`
export function website({logo,dots,photo,meta,footer}){
return `<div class="shell site"><header class="bar"><a href="/">${logo}</a><nav><a href="#edition">The book</a><a href="#app">Reading app</a><a href="#club">The club</a><a href="#faq">FAQ</a></nav><a class="cta" href="#join">Join the waitlist <span>↘</span></a></header>
<div class="split hero rule"><div class="copy"><div class="tag">${dots} Lettes reading club</div><h1>Read the book.<br>Meet the club<span class="red">.</span></h1><p>Fourteen days with Romeo &amp; Juliet. Read the hardcover at your own pace and meet other readers in the margins.</p><div class="actions"><a class="cta hot" href="/app/">Try the app　 →</a><a class="link" href="#edition">Explore the book ↓</a></div></div><div class="campaign"><img class="photo" src="/cafe.webp" alt="A reader with the red Lettes hardcover at a café"><div class="row"><small id="caption">01 / 02　 Out in the city</small><button aria-label="Change photograph" id="switch">→</button></div></div></div>
${meta('01　 /　 The edition','William Shakespeare　 ·　 1597')}
<div class="split rule" id="edition">${photo}<div class="copy"><small class="tag">${dots} Book no. 01</small><h2>Romeo<br>&amp; Juliet<span class="red">.</span></h2><p>Two teenagers steal a moment at a party. By morning they’re planning a wedding. What do they see in each other that the rest of Verona can’t?</p><div class="facts"><div>Format <b>Hardcover</b></div><div>Languages <b>English &amp; Italian</b></div><div>Club format <b>14 days · 5 acts</b></div></div><a class="link" href="/app/#read">Read the balcony scene →</a></div></div>
${meta('02　 /　 The app','Interactive preview')}
<section class="split rule dark" id="app"><div class="copy"><small>Day 04　 /　 Act II</small><h2>Meet me at<br>the balcony<span class="red">.</span></h2><p>Try the reader here. Save a line, listen to the scene or open the notes to see what Elena heard in Romeo’s first question.</p><a class="cta" href="/app/">Open full demo ↗</a></div><div class="stage dotted" data-demo>${demo(0)}</div></section>
${meta('03　 /　 The club','14-day reading plan')}
<section class="rule" id="club"><div class="pad"><h2>Two weeks in Verona<span class="red">.</span></h2></div>
<div class="trio rule">${[['01 – 03','The masked ball','Read Act I. Pick the moment you think the two strangers recognise what’s happening.'],['04 – 09','The secret wedding','Follow Acts II and III. Compare notes on who takes the biggest risk before the duel.'],['10 – 14','The last letter','Finish Acts IV and V. Bring one line to the club discussion that changed how you saw the ending.']].map(([d,t,p])=>'<article class="pad"><small class="red">Days '+d+'</small><h3>'+t+'</h3><p>'+p+'</p></article>').join('')}</div></section>
${waitlist}
<section class="split rule" id="faq"><div class="copy"><small>05　 /　 FAQ</small><h2>Before you<br>join<span class="red">.</span></h2></div><div class="faq">
${[['Can I read without a copy?','Yes. The demo includes three passages in English. You can try it without an account or a book.'],['What’s the reading lab?','It’s a way to tell Lettes how you read, keep notes and talk about books. Select the reading lab on the form if you’d like to participate.'],['What happens to my request?','The form prepares a message for you to send. Only Lettes can confirm your place. You can also apply through the <a class="link" href="https://lettescompany.com/#partecipa">official site ↗</a>.'],['Can others see my notes?','The club comments in this demo are fictional. Your own notes and saved lines stay in this browser.']].map(([q,a],i)=>'<details '+(!i?'open':'')+'><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}</div></section>${footer}</div>`
}
