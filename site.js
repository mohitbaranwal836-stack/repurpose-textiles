
const mt=document.getElementById('mt'),n=document.getElementById('nav');
mt&&mt.addEventListener('click',()=>{const o=n.classList.toggle('open');mt.setAttribute('aria-expanded',o)});
document.querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('[data-cat]').forEach(c=>c.hidden=!((b.dataset.f==='all'&&!c.dataset.sub)||c.dataset.cat===b.dataset.f))}));
const f=document.getElementById('qf');
if(f){const p=new URLSearchParams(location.search).get('product');if(p)f.interest.value=p;
 const msg=()=>{const d=new FormData(f);return `Enquiry - Repurpose Textiles\nName: ${d.get('name')}\nCompany: ${d.get('company')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nInterested in: ${d.get('interest')}\nDetails: ${d.get('message')}`};
 document.getElementById('sw').addEventListener('click',()=>{if(f.reportValidity())open('https://wa.me/19723810260?text='+encodeURIComponent(msg()))});
 f.addEventListener('submit',e=>{e.preventDefault();location.href='mailto:Ben@Repurpose-Textiles.com?subject='+encodeURIComponent('Enquiry')+'&body='+encodeURIComponent(msg())})}
document.querySelectorAll('.pill').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')==='true',h=document.querySelector('.pp .hint');
 document.querySelectorAll('.pill').forEach(function(x){x.setAttribute('aria-pressed','false')});
 document.querySelectorAll('.pp .card').forEach(function(c){c.hidden=true});
 if(on){h.hidden=false}else{b.setAttribute('aria-pressed','true');document.querySelector('.pp .card[data-k="'+b.dataset.k+'"]').hidden=false;h.hidden=true}})});
document.querySelectorAll('.thumbs button').forEach(function(b){b.addEventListener('click',function(){var c=b.closest('.card'),m=c.querySelector('img.main');m.src=b.querySelector('img').src;m.alt=b.dataset.alt;c.querySelectorAll('.thumbs button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})})});

var ff=document.getElementById('ff');
if(ff){var fmsg=function(){var d=new FormData(ff);return 'Fundraiser request - Repurpose Textiles\nOrganization: '+d.get('org')+'\nType: '+d.get('orgtype')+'\nContact: '+d.get('name')+'\nEmail: '+d.get('email')+'\nPhone: '+d.get('phone')+'\nPreferred start: '+d.get('start')+'\nDrive length: '+d.get('length')+'\nLocation: '+d.get('place')+'\nNotes: '+d.get('notes')};
 document.getElementById('fw').addEventListener('click',function(){if(ff.reportValidity())open('https://wa.me/19723810260?text='+encodeURIComponent(fmsg()))});
 ff.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:Ben@Repurpose-Textiles.com?subject='+encodeURIComponent('Fundraiser request')+'&body='+encodeURIComponent(fmsg())})}

document.querySelectorAll('[data-goto]').forEach(function(b){b.addEventListener('click',function(){var c=document.querySelector('.chips button[data-f="'+b.dataset.goto+'"]');if(c){c.click();c.scrollIntoView({block:'center'})}})});

var vd=document.getElementById('vd');
if(vd){var vv=document.getElementById('vv');
 var vstop=function(){vv.pause();vv.removeAttribute('src');vv.load()};
 document.querySelectorAll('[data-video]').forEach(function(b){b.addEventListener('click',function(){vv.src=b.dataset.video;if(b.dataset.poster)vv.poster=b.dataset.poster;if(vd.showModal){vd.showModal()}else{vd.setAttribute('open','')}var pr=vv.play();if(pr&&pr.catch)pr.catch(function(){})})});
 vd.addEventListener('close',vstop);
 vd.querySelector('.vclose').addEventListener('click',function(){if(vd.close){vd.close()}else{vd.removeAttribute('open');vstop()}});
 vd.addEventListener('click',function(e){if(e.target===vd&&vd.close)vd.close()})}
