const nav=document.getElementById('nav');
const menuBtn=document.getElementById('menuBtn');
if(menuBtn&&nav){menuBtn.onclick=()=>nav.classList.toggle('open');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));}
const slides=[...document.querySelectorAll('.slide')];
let active=0;
function show(n){if(!slides.length)return;active=(n+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===active));}
const prev=document.getElementById('prev');
const next=document.getElementById('next');
if(prev)prev.onclick=()=>show(active-1);
if(next)next.onclick=()=>show(active+1);
