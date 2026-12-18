// splash (once per session)
const sp=document.getElementById('splash');
if(sp){
  if(sessionStorage.getItem('splash')){sp.remove()}
  else{setTimeout(()=>{sp.classList.add('done');sessionStorage.setItem('splash','1');setTimeout(()=>sp.remove(),900)},3200)}
}
// mobile nav
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{const u=document.querySelector('nav ul');u&&u.classList.remove('open')}));
const bg=document.querySelector('.burger'),ul=document.querySelector('nav ul');
if(bg)bg.addEventListener('click',()=>{const o=ul.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
// 3D tilt
document.querySelectorAll('.card,.frame').forEach(el=>{
  el.addEventListener('mousemove',e=>{
    const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`perspective(900px) rotateY(${px*14}deg) rotateX(${-py*14}deg) translateZ(10px)`;
  });
  el.addEventListener('mouseleave',()=>{el.style.transform=''});
});
// reveal + skill bars + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  e.target.querySelectorAll('.skill i b').forEach(b=>{b.style.width=b.dataset.w+'%'});
  e.target.querySelectorAll('[data-n]').forEach(n=>{
    const t=+n.dataset.n;let i=0;
    const s=setInterval(()=>{i++;n.textContent=i+(n.dataset.s||'');if(i>=t)clearInterval(s)},900/t);
  });
  io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// typing role
const role=document.getElementById('role');
if(role){
  const R=['AI Engineer','Generative AI Engineer','Machine Learning Engineer','Data Scientist','Python Developer'];
  let a=0,b=0,del=false;
  (function t(){
    const w=R[a];role.textContent=w.slice(0,b)+'▍';
    if(!del&&b===w.length){del=true;return setTimeout(t,1400)}
    if(del&&b===0){del=false;a=(a+1)%R.length}
    b+=del?-1:1;setTimeout(t,del?40:80);
  })();
}
// project filters
const fb=document.querySelectorAll('.filters button');
fb.forEach(b=>b.addEventListener('click',()=>{
  fb.forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('[data-cat]').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f));
}));
// contact form -> opens the visitor's email app
const f=document.getElementById('cform');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(f);
  location.href='mailto:chandankmishra567@gmail.com?subject='+encodeURIComponent(d.get('subject'))+'&body='+encodeURIComponent(d.get('message')+'\n\n- '+d.get('name')+' ('+d.get('email')+')');
});

// theme toggle (remembered)
const root=document.documentElement,tb=document.querySelector('.theme');
try{if(localStorage.getItem('theme')==='light')root.dataset.theme='light'}catch(e){}
if(tb)tb.addEventListener('click',()=>{const l=root.dataset.theme!=='light';root.dataset.theme=l?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}});
// scroll progress + back to top
const pg=document.getElementById('progress'),tp=document.querySelector('.top');
addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;if(pg)pg.style.width=(h>0?scrollY/h*100:0)+'%';if(tp)tp.classList.toggle('show',scrollY>500)},{passive:true});
if(tp)tp.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
// live GitHub repos
const rp=document.getElementById('repos');
if(rp){
  const esc=s=>String(s||'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  let all=[];
  const draw=q=>{const l=all.filter(r=>(r.name+' '+(r.description||'')+' '+(r.language||'')).toLowerCase().includes(q));
    rp.innerHTML=l.length?l.map(r=>`<a class="card repo" href="${esc(r.html_url)}" target="_blank" rel="noopener"><h3>${esc(r.name)}</h3><p>${esc(r.description)||'No description yet.'}</p><div class="meta"><span>${esc(r.language)||'-'}</span><span>Updated ${new Date(r.pushed_at).toLocaleDateString()}</span></div></a>`).join(''):'<p class="note">No matching repositories.</p>'};
  fetch('https://api.github.com/users/chandankmishra2000/repos?sort=pushed&per_page=30').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{all=d.filter(r=>!r.fork);draw('')})
   .catch(()=>{rp.innerHTML='<p class="note">Could not load repositories right now. <a style="color:var(--aqua)" href="https://github.com/chandankmishra2000?tab=repositories" target="_blank" rel="noopener">Open GitHub</a></p>'});
  const rs=document.getElementById('rsearch');if(rs)rs.addEventListener('input',()=>draw(rs.value.toLowerCase()));
}
// memory game
const bd=document.getElementById('board');
if(bd){
  const W=['Python','SQL','RAG','LLM','Docker','AWS','Flask','Pandas'];
  let lv=6,first=null,lock=false,mv=0,t=0,ti=null,done=0;
  const $=id=>document.getElementById(id),key='dm_best_';
  const best=()=>{try{return localStorage.getItem(key+lv)}catch(e){return null}};
  function start(){
    clearInterval(ti);mv=0;t=0;done=0;first=null;lock=false;ti=null;
    $('mv').textContent=0;$('tm').textContent=0;$('bs').textContent=best()||'-';$('win').classList.remove('show');
    bd.style.gridTemplateColumns=`repeat(${lv===6?3:4},1fr)`;
    const d=W.slice(0,lv).flatMap(w=>[w,w]).sort(()=>Math.random()-.5);
    bd.innerHTML=d.map(w=>`<button class="tile" data-w="${w}" aria-label="Hidden tile"><span class="f">?</span><span class="b">${w}</span></button>`).join('');
  }
  bd.addEventListener('click',e=>{
    const el=e.target.closest('.tile');if(!el||lock||el===first||el.classList.contains('ok'))return;
    if(!ti)ti=setInterval(()=>{t++;$('tm').textContent=t},1000);
    el.classList.add('up');
    if(!first){first=el;return}
    mv++;$('mv').textContent=mv;
    if(first.dataset.w===el.dataset.w){first.classList.add('ok');el.classList.add('ok');first=null;done++;
      if(done===lv){clearInterval(ti);const b=best();if(!b||mv<+b){try{localStorage.setItem(key+lv,mv)}catch(e){}}
        $('bs').textContent=best()||mv;$('wmsg').textContent=`Done in ${mv} moves and ${t} seconds.`;$('win').classList.add('show')}}
    else{lock=true;const a=first;first=null;setTimeout(()=>{a.classList.remove('up');el.classList.remove('up');lock=false},750)}
  });
  document.querySelectorAll('[data-lv]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-lv]').forEach(x=>x.classList.remove('on'));b.classList.add('on');lv=+b.dataset.lv;start()}));
  $('rs').addEventListener('click',start);start();
}

// scroll past the bottom -> go to the next page
(function(){
  const links=[...document.querySelectorAll('header nav a')].map(a=>({href:a.getAttribute('href'),name:a.textContent.trim()}));
  const cur=(location.pathname.split('/').pop()||'index.html');
  const i=links.findIndex(l=>l.href===cur);
  if(i<0||i>=links.length-1) return;
  const next=links[i+1];
  const hint=document.createElement('div');
  hint.className='nextpage';
  hint.innerHTML='<span>Keep scrolling for <b>'+next.name+'</b> &#8595;</span><i><b></b></i>';
  document.body.appendChild(hint);
  const bar=hint.querySelector('i b');
  const T=350; let acc=0, idle, go=false, ready=false, ty=null;
  setTimeout(()=>{ready=true},900);
  const atBottom=()=>window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3;
  const nearBottom=()=>window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-120;
  const show=()=>hint.classList.toggle('on',nearBottom()&&!go);
  const reset=()=>{acc=0;bar.style.width='0%'};
  const push=d=>{
    if(go||!ready) return;
    if(d<=0||!atBottom()){reset();return;}
    acc+=d; bar.style.width=Math.min(100,acc/T*100)+'%';
    clearTimeout(idle); idle=setTimeout(reset,450);
    if(acc>=T){go=true;hint.classList.remove('on');document.body.classList.add('leaving');setTimeout(()=>{location.href=next.href},260);}
  };
  addEventListener('scroll',show,{passive:true}); show();
  addEventListener('wheel',e=>{ if(e.target.closest&&e.target.closest('textarea,input,select')) return; push(e.deltaY); },{passive:true});
  addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
  addEventListener('touchmove',e=>{ if(ty===null) return; const y=e.touches[0].clientY; push((ty-y)*3); ty=y; },{passive:true});
  addEventListener('keydown',e=>{ if((e.key==='ArrowDown'||e.key==='PageDown'||e.key===' ')&&!/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) push(60); });
  addEventListener('pageshow',()=>{go=false;reset();document.body.classList.remove('leaving')});
})();
