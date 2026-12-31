const $=s=>document.querySelector(s)
let cover=false
$('#switch').onclick=()=>{
  cover=!cover
  $('.campaign img').src=cover?'/book.webp':'/cafe.webp'
  $('.campaign img').alt=cover?'The Lettes concept cover':'Reading at a café'
  $('#caption').textContent=cover?'02 / 02　 The cover':'01 / 02　 Out in the city'
}
const review=$('#review'),text=$('#review textarea')
$('#wait').onsubmit=e=>{
 e.preventDefault()
 const name=$('#person').value.trim(),email=$('#email').value.trim(),age=$('#age').value
 const interests=[$('#founder').checked?'founding membership':'',$('#lab').checked?'the reading lab':''].filter(Boolean)
 text.value=['Hi Sara,', '', 'Please add me to the Lettes waitlist.'+(interests.length?' I’m interested in '+interests.join(' and ')+'.':''),'','Name: '+name,'Email: '+email,age?'Age: '+age:'','','Thank you!'].filter((line,i)=>i!==6||line).join('\n')
 $('#mail').href='mailto:info@lettescompany.com?subject=Lettes%20waitlist%20request&body='+encodeURIComponent(text.value)
 $('#status').textContent=''
 review.showModal()
}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(text.value);$('#status').textContent='Copied. Open Sara’s profile to paste and send.'}
 catch{text.select();$('#status').textContent='Select Copy on your device, then open Sara’s profile.'}
}
$('#edit').onclick=$('#dismiss').onclick=()=>review.close()
