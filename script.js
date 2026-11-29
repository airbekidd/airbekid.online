const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
/* ====== EDIT YOUR DETAILS HERE ====== */
const EMAIL="deddyairfr@gmail.com";
const SOC={Instagram:"https://instagram.com/iii1xce",YouTube:"https://youtube.com/@airbekid",Spotify:"https://open.spotify.com/user/31dhmmrscmc4hf2ykxwygkw2gn5i?si=f3001362686d4c68"};
const DISCORD="airrrr";
/* ====== data ====== */
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC={ig:ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'),yt:ic('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'),sp:ic('<circle cx="12" cy="12" r="10"/><path d="M6.5 9.5c3.5-1.2 7.5-1 11 .8M7.2 12.8c3-.9 6-.6 9 .8M8 16c2.4-.6 4.6-.4 7 .7"/>'),ml:ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>')};
IC.dc=ic('<path d="M8 8c2.5-1 5.5-1 8 0 1.5 2 2.5 5 2.5 8-1.5 1-3 1.5-4.5 1.8l-1-1.6c-.7.1-1.3.1-2 0l-1 1.6C8.5 17.5 7 17 5.5 16c0-3 1-6 2.5-8z"/><circle cx="9.5" cy="12.5" r="1"/><circle cx="14.5" cy="12.5" r="1"/>');
const CAT=`<svg class="pet cat" viewBox="0 0 200 220"><path class="tail" d="M150 192C196 196 200 140 172 128" stroke="#f08a3c" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="178" rx="52" ry="38" fill="#ff9f5a"/><ellipse cx="78" cy="208" rx="16" ry="9" fill="#ffe2c6"/><ellipse cx="122" cy="208" rx="16" ry="9" fill="#ffe2c6"/><g class="head"><path class="ear l" d="M50 82L56 28L94 60Z" fill="#ff9f5a"/><path class="ear r" d="M150 82L144 28L106 60Z" fill="#ff9f5a"/><path d="M60 70L62 44L82 60Z" fill="#ffb4c2"/><path d="M140 70L138 44L118 60Z" fill="#ffb4c2"/><ellipse cx="100" cy="102" rx="58" ry="50" fill="#ff9f5a"/><path d="M100 54V70M88 56L90 70M112 56L110 70" stroke="#e0762a" stroke-width="4" stroke-linecap="round"/><g class="eyes"><ellipse cx="76" cy="100" rx="8" ry="10" fill="#1a1a22"/><ellipse cx="124" cy="100" rx="8" ry="10" fill="#1a1a22"/><circle cx="79" cy="96" r="3" fill="#fff"/><circle cx="127" cy="96" r="3" fill="#fff"/></g><ellipse cx="100" cy="120" rx="26" ry="18" fill="#ffe2c6"/><path d="M94 114h12l-6 7z" fill="#ff7a93"/><path d="M100 121v6M100 127q-7 6-13 1M100 127q7 6 13 1" stroke="#1a1a22" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M60 118H30M60 126L32 134M140 118h30M140 126l28 8" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g></svg>`;
const DOG=`<svg class="pet dog" viewBox="0 0 200 220"><path class="tail" d="M150 188C190 180 194 136 174 122" stroke="#c98a45" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="178" rx="56" ry="38" fill="#e0a860"/><ellipse cx="76" cy="208" rx="17" ry="9" fill="#f6dfb9"/><ellipse cx="124" cy="208" rx="17" ry="9" fill="#f6dfb9"/><g class="head"><g class="ear l"><ellipse cx="46" cy="96" rx="20" ry="38" fill="#8a5a2b" transform="rotate(14 46 96)"/></g><g class="ear r"><ellipse cx="154" cy="96" rx="20" ry="38" fill="#8a5a2b" transform="rotate(-14 154 96)"/></g><ellipse cx="100" cy="102" rx="54" ry="48" fill="#e0a860"/><ellipse cx="100" cy="122" rx="32" ry="24" fill="#f6dfb9"/><g class="eyes"><circle cx="78" cy="94" r="7" fill="#1a1a22"/><circle cx="122" cy="94" r="7" fill="#1a1a22"/><circle cx="80" cy="91" r="2.5" fill="#fff"/><circle cx="124" cy="91" r="2.5" fill="#fff"/></g><ellipse cx="100" cy="111" rx="10" ry="7" fill="#1a1a22"/><path class="tongue" d="M93 129Q100 152 107 129Z" fill="#ff6f91"/><path d="M100 118v8M100 126q-9 8-17 1M100 126q9 8 17 1" stroke="#1a1a22" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></svg>`;
const SK=[["Playing Games",99.80,["God-of-War","Resident-Evil","FPS","Elden-Ring","Soul"]],["Videos & Movies",88,["YouTube","Doom-Scrolling","Movies","Anime","Random-Shit","P*rn"]],["Bike's",100,["Kawasaki","Royal-Enfield","Aprilla","Bajaj","Yamaha"]],["Hobbies",85,["Fap","Gaming","Late Walks","Editing","Chilling","Gym"]]];
const PJ=[["Instagram", "...", ["Photos","Reels","Pets"], "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(dog.png) center/cover", "a", "ig",SOC.Instagram,"Follow"],["YouTube","Live stream and gaming videos. Hit subscribe if you like good vibes.",["Videos","Vlogs"],"linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(you.jpg) center/cover","b","yt",SOC.YouTube,"Subscribe"],["Spotify","The playlists I keep on repeat. Press play and stay a while.",["Playlists","Music"],"linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(spot.jpg) center/cover","c","sp",SOC.Spotify,"Listen"],["Discord","Add me and let's chat: "+DISCORD,["Chat","Friends"],"linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(dis.jpg) center/cover","d","dc","copy:"+DISCORD,"airrrr"]];
const TL=[["2026 — Now","Sharing my vibe online","Discord · YouTube · Spotify","Late Night Chill, Videos and Playlists, and Building a Little Community of Friends."],["2015","Mobile Gaming","Started Gaming on PC","Mini Militia, Clash of Clan, Rope Hero, PUBG"],["2012","PC Gaming","Started Gaming on PC","First PC Game GTA Vice City, Tarzan,IGI"],["2010","Started Gaming","Nes-Console","Started Playing 8-16 Bit Gaming ,J2ME Games"]];
/* render */
$('#sk').innerHTML=SK.map(([t,p,c])=>`<div class="card tilt"><div class="ch"><h3>${t}</h3><div class="rg"><svg viewBox="0 0 44 44"><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" data-p="${p}" cx="22" cy="22" r="18"/></svg><em>${p}</em></div></div><div class="chips">${c.map(x=>`<span class="chip"><i>${x.replace(/[^A-Za-z]/g,'').slice(0,2)}</i>${x}</span>`).join('')}</div></div>`).join('');
$('#pg').innerHTML=PJ.map(([t,d,s,g,k,n,u,c])=>`<article class="pj ${k}"><div class="ph"><div class="tilt" data-cur="Open"><div class="pimg"><div class="pin" style="background:${g}"><b>${IC[n]}</b></div><div class="pb"></div></div></div></div><div class="pm"><div><h3>${t}</h3><p>${d}</p><div class="tags">${s.map(x=>`<span>${x}</span>`).join('')}</div></div><div class="lk"><a ${u.startsWith('copy:')?`data-copy="${u.slice(5)}"`:`href="${u}" target="_blank" rel="noopener"`} data-cur="">${c} ↗</a></div></div></article>`).join('');
$('#tl').insertAdjacentHTML('beforeend',TL.map(([y,t,k,d])=>`<div class="ti"><time>${y}</time><div><h3>${t}</h3><div>${k}</div><p>${d}</p></div></div>`).join(''));
$('#mail').textContent=EMAIL;
$('.soc').innerHTML=Object.entries(SOC).map(([n,u],i)=>`<a class="btn mag" href="${u}" target="_blank" rel="noopener">${[IC.ig,IC.yt,IC.sp][i]}${n} ↗</a>`).join('');
$$('[data-copy]').forEach(a=>a.addEventListener('click',async()=>{const t=a.textContent;try{await navigator.clipboard.writeText(a.dataset.copy);a.textContent='Copied ✓';setTimeout(()=>a.textContent=t,1600)}catch(x){}}));
/* pets */
$('#hp').innerHTML=CAT+DOG;$('#cs').innerHTML=CAT;$('#ds').innerHTML=DOG;
$('#paws').innerHTML=Array.from({length:18},(_,i)=>`<svg style="animation-delay:${i*.22}s"><use href="#paw"/></svg>`).join('');
$$('.pc').forEach(c=>c.addEventListener('click',e=>{c.classList.add('say');clearTimeout(c._t);c._t=setTimeout(()=>c.classList.remove('say'),1400);const r=c.getBoundingClientRect();for(let i=0;i<7;i++){const h=document.createElement('span');h.className='heart';h.textContent=c.dataset.e;h.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;--dx:${(Math.random()-.5)*120}px`;c.appendChild(h);setTimeout(()=>h.remove(),1300)}}));
/* helpers */
function split(el){el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w">${[...w].map(c=>`<span class="c">${c}</span>`).join('')}</span>`).join(' ');return $$('.c',el)}
/* clock + form + copy (work without GSAP) */
const tick=()=>{$('#clock').textContent='Local time '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})};tick();setInterval(tick,30000);
const KEY="493236cf-4526-43ab-b9e5-277e0fc422e7";
$('#cf').addEventListener('submit',async e=>{
 e.preventDefault();
 const f=e.currentTarget,b=$('button',f),t=b.textContent;
 b.textContent='Sending…';b.disabled=true;
 try{
  const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:KEY,subject:'New message from '+$('#fn').value,name:$('#fn').value,email:$('#fe').value,message:$('#fm').value,message:$('#fm').value,botcheck:$('#bc').checked})});
  const j=await r.json();
  if(!j.success)throw 0;
  b.textContent='Sent ✓ Thank you!';f.reset();
 }catch(x){b.textContent='Failed — try again'}
 setTimeout(()=>{b.textContent=t;b.disabled=false},3000);
});
$('#mail').addEventListener('click',async e=>{const b=e.currentTarget,t=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied ✓';setTimeout(()=>b.textContent=t,1600)}catch(x){location.href='mailto:'+t}});
const UID="976822710892109884";
async function live(d){
 try{
    d=d||(await (await fetch('https://api.lanyard.rest/v1/users/'+UID)).json()).data;
  const col={online:'#3ba55d',idle:'#faa61a',dnd:'#ed4245',offline:'#747f8d'}[d.discord_status];
  const g=d.activities.find(a=>a.type===0);
    let img='';
  if(g){
   const a=g.assets&&g.assets.large_image;
   if(a) img=a.startsWith('mp:external/')?'https://media.discordapp.net/external/'+a.slice(12):`https://cdn.discordapp.com/app-assets/${g.application_id}/${a}.png`;
   else if(g.application_id){try{const r=await (await fetch('https://discord.com/api/v9/applications/'+g.application_id+'/rpc')).json();if(r.icon)img=`https://cdn.discordapp.com/app-icons/${g.application_id}/${r.icon}.png`}catch(e){}}
  }
  $('#lvd').innerHTML=`<small>Discord</small><div class="st"><i style="background:${col}"></i>${d.discord_status}</div>`+(g?`<div class="sp-row">${img?`<img src="${img}" alt="">`:'<div class="gm">🎮</div>'}<div><b>${g.name}</b><p>${g.details||g.state||'Playing now'}</p></div></div>`:`<p>Not playing anything right now</p>`);
  const s=d.spotify;
    $('#lvs').innerHTML=s?`<small>Spotify<span class="eq"><i></i><i></i><i></i></span></small><div class="sp-row"><img src="${s.album_art_url}" alt=""><div><b>${s.song}</b><p>${s.artist}</p></div></div>`:`<small>Spotify</small><p>Not listening right now</p>`;
 }catch(e){}
}
live();setInterval(live,15000);
function ws(){const w=new WebSocket('wss://api.lanyard.rest/socket');let hb;
w.onmessage=e=>{const m=JSON.parse(e.data);
if(m.op===1){w.send(JSON.stringify({op:2,d:{subscribe_to_id:UID}}));hb=setInterval(()=>w.send(JSON.stringify({op:3})),m.d.heartbeat_interval)}
if(m.op===0)live(m.d)};
w.onclose=()=>{clearInterval(hb);setTimeout(ws,3000)}}
ws();
const VK="dansh-gaur-site-7391-visits";
async function visits(){
 try{
  const seen=localStorage.getItem('counted');
  const r=await fetch('https://countapi.mileshilliard.com/api/v1/'+(seen?'get/':'hit/')+VK);
  const j=await r.json();
  if(!seen)localStorage.setItem('counted','1');
  $('#vc').textContent=Number(j.value).toLocaleString();
 }catch(e){$('#vw').style.display='none'}
}
visits();
/* easter egg: monkey */
function monkey(){
 if(document.querySelector('.monkey'))return;
 const m=document.createElement('div');m.className='monkey';
 m.innerHTML='<img src="monkey.gif?'+Date.now()+'" alt="">';
 document.body.appendChild(m);setTimeout(()=>m.remove(),11200);
}
let kb='';
addEventListener('keydown',e=>{
 if(/input|textarea/i.test(e.target.tagName))return;
 kb=(kb+e.key.toLowerCase()).slice(-6);
 if(kb==='monkey'){kb='';monkey()}
});
let lc=0,lt;
$('.logo').addEventListener('click',()=>{lc++;clearTimeout(lt);lt=setTimeout(()=>lc=0,1500);if(lc>=5){lc=0;monkey()}});
/* easter egg: night mode, pets fall asleep */
const hr=new Date().getHours();
if(hr>=22||hr<6||location.search.includes('night')){
 document.body.classList.add('night');
 $$('#hp,.pc').forEach(box=>[0,1,2].forEach(i=>{const z=document.createElement('span');z.className='zz';z.textContent=i<2?'z':'Z';z.style.cssText=`animation-delay:${i}s;font-size:${18+i*6}px;margin-left:${i*12}px`;box.appendChild(z)}));
}
const T0=document.title;
document.addEventListener('visibilitychange',()=>{document.title=document.hidden?'Come back 🐱':T0});
if(!window.gsap){$('#pre').remove()}else{
gsap.registerPlugin(ScrollTrigger);
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* smooth scroll */
let lenis;try{lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);lenis.stop()}catch(e){}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();closeMenu();lenis?lenis.scrollTo(t,{duration:1.6}):t.scrollIntoView({behavior:'smooth'})}));
/* cursor */
const cur=$('#cur'),cx=gsap.quickTo(cur,'x',{duration:.35,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.35,ease:'power3'});
addEventListener('mousemove',e=>{cx(e.clientX);cy(e.clientY)});
document.addEventListener('mouseover',e=>{const d=e.target.closest('[data-cur]'),h=e.target.closest('a,button,input,textarea');cur.classList.toggle('lbl',!!(d&&d.dataset.cur));cur.textContent=d?d.dataset.cur:'';cur.classList.toggle('hov',!!h&&!(d&&d.dataset.cur))});
/* magnetic */
$$('.mag').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.35,y:(e.clientY-r.top-r.height/2)*.35,duration:.4,ease:'power3'})});el.addEventListener('mouseleave',()=>gsap.to(el,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'}))});
/* tilt + card spotlight */
$$('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(el,{rotationY:x*10,rotationX:-y*10,transformPerspective:900,duration:.5,ease:'power2'});el.style.setProperty('--x',e.clientX-r.left+'px');el.style.setProperty('--y',e.clientY-r.top+'px')});el.addEventListener('mouseleave',()=>gsap.to(el,{rotationX:0,rotationY:0,duration:.8,ease:'power3'}))});
/* hero spotlight + 3D parallax */
const hero=$('#hero');hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px');const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;gsap.to('#scene',{rotationY:nx*40,rotationX:-ny*40,x:nx*-40,y:ny*-30,duration:1.2,ease:'power3'})});
/* menu */
const menu=$('#menu'),mb=$('#mb');let open=false;
function closeMenu(){if(!open)return;open=false;menu.classList.remove('open');mb.textContent='Menu';gsap.to(menu,{clipPath:'circle(0px at calc(100% - 60px) 40px)',duration:.7,ease:'expo.inOut'});lenis&&lenis.start()}
mb.addEventListener('click',()=>{if(open)return closeMenu();open=true;menu.classList.add('open');mb.textContent='Close';lenis&&lenis.stop();gsap.to(menu,{clipPath:'circle(150% at calc(100% - 60px) 40px)',duration:1,ease:'expo.inOut'});gsap.fromTo('#menu a span',{yPercent:110},{yPercent:0,stagger:.07,duration:.9,ease:'expo.out',delay:.3})});
/* intro */
const c1=split($('#n1')),c2=split($('#n2'));gsap.set([...c1,...c2],{yPercent:115,rotate:8});gsap.set(['#tg','#ct','.top','nav'],{opacity:0,y:24});
const o={v:0},tl=gsap.timeline({onComplete:()=>lenis&&lenis.start()});
tl.to(o,{v:100,duration:rm?.2:1.8,ease:'power2.inOut',onUpdate:()=>{$('#cnt').textContent=Math.round(o.v)}},0).to('#bar',{scaleX:1,duration:rm?.2:1.8,ease:'power2.inOut'},0)
 .to('#pre',{yPercent:-100,duration:1.1,ease:'expo.inOut'},'+=.15')
 .to([...c1,...c2],{yPercent:0,rotate:0,stagger:.045,duration:1.4,ease:'expo.out'},'-=.5')
 .to(['.top','nav','#tg','#ct'],{opacity:1,y:0,stagger:.12,duration:1,ease:'power3.out'},'-=1');
gsap.to('.name',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('#scene',{y:-120,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
/* progress */
gsap.to('#prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
/* split headings */
$$('.sp').forEach(el=>{const cs=split(el);gsap.from(cs,{yPercent:115,rotate:6,stagger:.018,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}})});
$$('.rv').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
/* image reveals */
const reveal=(el,inner)=>{gsap.to(el,{clipPath:'inset(0% 0 0 0)',duration:1.5,ease:'expo.inOut',scrollTrigger:{trigger:el,start:'top 85%'}});if(inner)gsap.from(inner,{scale:1.4,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 85%'}})};
reveal('#ib');gsap.to('#ibin',{yPercent:12,ease:'none',scrollTrigger:{trigger:'#ib',scrub:true}});
$$('.pimg').forEach(el=>reveal(el,$('.pin',el)));
$$('.pj.b,.pj.d').forEach(el=>gsap.to(el,{y:-60,ease:'none',scrollTrigger:{trigger:el,scrub:true}}));
/* counters */
$$('[data-n]').forEach(el=>{const t={v:0};gsap.to(t,{v:+el.dataset.n,duration:2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(t.v)+(el.dataset.n>20?'+':''),scrollTrigger:{trigger:el,start:'top 90%'}})});
/* skills */
gsap.from('.card',{y:80,opacity:0,stagger:.12,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'#sk',start:'top 80%'}});
$$('.fg').forEach(c=>gsap.to(c,{strokeDashoffset:113.1*(1-c.dataset.p/100),duration:1.8,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 90%'}}));
gsap.from('.pc',{y:80,opacity:0,stagger:.15,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'#pets',start:'top 70%'}});
gsap.from('.lc',{y:60,opacity:0,stagger:.15,duration:1,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.lv',start:'top 85%'}});
/* timeline */
gsap.to('#fill',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 60%',end:'bottom 60%',scrub:true}});
$$('.ti').forEach(el=>gsap.from(el.children,{x:-40,opacity:0,stagger:.12,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
}
