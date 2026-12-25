// Opens the next page automatically once the visitor scrolls to the bottom
(function(){
  const P=[['index','Home'],['about','About'],['experience','Experience'],['projects','Projects'],['skills','Skills'],['game','Play'],['resume','Resume'],['contact','Contact']];
  const name=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
  const i=P.findIndex(p=>p[0]===name);if(i<0)return;
  const prev=P[i-1],next=P[i+1],main=document.querySelector('main');
  const to=next||P[0];
  const nav=document.createElement('nav');nav.className='pager wrap';nav.setAttribute('aria-label','Page navigation');
  nav.innerHTML=`<a class="pnext" href="${to[0]}.html"><span><small>${next?'Next page':'Back to start'}</small><strong>${to[1]}</strong></span><b aria-hidden="true">&#8594;</b><i></i></a>
    <div class="psub">${prev?`<a href="${prev[0]}.html">&#8592; ${prev[1]}</a>`:'<span></span>'}<button type="button" hidden>Stay on this page</button></div>`;
  main.appendChild(nav);
  const card=nav.querySelector('.pnext'),stay=nav.querySelector('button'),WAIT=1500;
  let timer=null,leaving=false,acted=false,stopped=false,ty=0;
  const atBottom=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  const cancel=()=>{clearTimeout(timer);timer=null;card.classList.remove('counting');stay.hidden=true};
  const go=url=>{if(leaving)return;leaving=true;document.body.classList.add('leaving');setTimeout(()=>location.href=url,280)};
  function start(){
    if(!next||timer||leaving||stopped||!acted||!atBottom()||document.getElementById('splash')||document.querySelector('nav ul.open'))return;
    if(document.activeElement&&document.activeElement.matches('input,textarea,select'))return;
    card.classList.add('counting');stay.hidden=false;timer=setTimeout(()=>go(card.getAttribute('href')),WAIT);
  }
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();cancel();go(a.getAttribute('href'))}));
  stay.addEventListener('click',()=>{stopped=true;cancel()});
  addEventListener('pageshow',e=>{if(e.persisted){leaving=false;acted=false;cancel();document.body.classList.remove('leaving')}});
  addEventListener('scroll',()=>{if(atBottom())start();else{stopped=false;cancel()}},{passive:true});
  // only a real downward gesture counts, so restored scroll positions never redirect
  const move=down=>{if(down){acted=true;start()}else cancel()};
  addEventListener('wheel',e=>{if(!e.ctrlKey&&e.deltaY)move(e.deltaY>0)},{passive:true});
  addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
  addEventListener('touchmove',e=>{const d=ty-e.touches[0].clientY;if(Math.abs(d)>12)move(d>0)},{passive:true});
  addEventListener('keydown',e=>{if(['ArrowDown','PageDown','End',' '].includes(e.key)&&!e.target.closest('input,textarea,button'))move(true);else if(['ArrowUp','PageUp','Home','Escape'].includes(e.key))cancel()});
  addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!nav.contains(e.target))cancel()});
  addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))cancel()});
})();
