const descriptions=["A racing car on a bend above Monaco harbour", "Birds between two fa\u00e7ades seen from below", "Casino fa\u00e7ade within a red and gold letter M", "White birds among gold clouds on red", "Gold watch dial against burgundy", "Blue equestrian engraving on ivory", "A figure facing a luminous doorway", "Sideways cinematic montage of city scenes and portraiture", "Classical bust in dark glasses against green lettering", "Blue sculpture holding a drink", "Marble bust crossed by a mint orbit beneath black type", "Portrait cut into vertical strips under serif lettering", "Columns framing mountains and a path", "Wine, green and cream colour studies", "Traffic signals against a bright blue sky"];
const pins=["https://at.pinterest.com/pin/699887598386150144/", "https://at.pinterest.com/pin/768778598920539985/", "https://at.pinterest.com/pin/643381496817822891/", "https://at.pinterest.com/pin/966725876281969051/", "https://www.pinterest.com/pin/316518680084159663/", "https://at.pinterest.com/pin/209276713930398659/", "https://at.pinterest.com/pin/915990011741508848/", "https://www.pinterest.com/pin/773774779776207729/", "https://www.pinterest.com/pin/709879960070698355/", "https://www.pinterest.com/pin/1093671090796588013/", "https://at.pinterest.com/pin/1035687245584276008/", "https://at.pinterest.com/pin/937171003738174092/", "https://at.pinterest.com/pin/1049409150736817632/", "https://at.pinterest.com/pin/872783602834470916/", "https://at.pinterest.com/pin/90986854973012222/"];
const $=s=>document.querySelector(s), stage=$('#stage'), modal=$('dialog'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const names=['Monaco Grand Prix','Looking Up','Monte Carlo','Crimson Flight','Oyster','Torino','Verge','After Hours','David','Neon Gods','Discipline','Freedom','Gates of Heaven','Bordo','Prism'];
const order=[10,6,0,9,12,4,1,7,13,11,2,14,8,5,3], step=500;
const pad=n=>String(n).padStart(2,'0'), wrap=n=>(n+15)%15;
const damp=(current,target,lambda,delta)=>current+(target-current)*(1-Math.exp(-lambda*delta));
function smoothstep(t){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
const segment=(p,a,b)=>smoothstep((p-a)/(b-a));
const lenis=new Lenis({lerp:.115,smoothWheel:!reduced.matches});
let pos=0,active=-1,gridMode=false,goal=null,tx=0,ty=0,x=0,y=0,drag=null,ignore=false,timer;
document.addEventListener('error',e=>{
 if(e.target instanceof HTMLImageElement && e.target.src.includes('/previews/'))e.target.src=e.target.src.replace('/previews/','/art/').replace('.webp','.jpg');
},true);
const cards=order.map((id,i)=>{
 const btn=document.createElement('button');btn.className='card';btn.setAttribute('aria-label',names[id]);btn.innerHTML='<img alt="" draggable="false">';
 btn.onclick=()=>{if(!ignore)i===active?view(i):go(i);ignore=false};stage.append(btn);
 const item=document.createElement('button');item.innerHTML='<img loading="lazy" src="previews/'+id+'.webp" alt="">'+pad(i+1)+'　'+names[id];item.onclick=()=>view(i);$('#catalog').append(item);
 $('#ticks').append(document.createElement('em'));return btn
});
function render(){
 const index=Math.round(pos),w=cards.find(card=>!card.hidden).offsetWidth,spacing=Math.min(innerWidth*.159,w*.89);
 if(index!==active){active=index;$('#title').textContent=names[order[index]];$('#number').textContent=pad(index+1)+' / 15';[...$('#ticks').children].forEach((el,i)=>el.classList.toggle('on',i===active))}
 cards.forEach((card,i)=>{
 const d=wrap(i-pos+7.5)-7.5,a=Math.abs(d),sign=Math.sign(d);
 card.hidden=a>=4;card.tabIndex=i===index?0:-1;
 if(card.hidden)return;
 if(!card.firstChild.hasAttribute('src'))card.firstChild.src='previews/'+order[i]+'.webp';
 const focus=1-segment(a,0,1);
 gsap.set(card,{xPercent:-50,yPercent:-50,x:d*spacing+(innerWidth<=750?sign*w*.4*Math.min(a,1):0),y:w*(.065*a+.016*a*a-.04),rotation:d*6.6,rotationY:x*focus*5,rotationX:-y*focus*3,scale:1-.087*a,opacity:1-segment(a,3,4),zIndex:Math.round(1000-a*100)});
 });
}
function go(i,instant=false){
 goal=wrap(i);clearTimeout(timer);
 lenis.scrollTo(goal*step,{immediate:instant||reduced.matches||i<0||i>14,duration:.72,easing:smoothstep,onComplete:()=>{goal=null}});
}
function switchMode(grid){
 if(gridMode===grid)return;gridMode=grid;clearTimeout(timer);goal=null;
 document.body.classList.toggle('list',grid);
 $('#grid').setAttribute('aria-pressed',grid);$('#gallery').setAttribute('aria-pressed',!grid);
 lenis.resize();go(grid?0:active,true);if(!grid)render()
}
$('#gallery').onclick=()=>switchMode(false);$('#grid').onclick=()=>switchMode(true);
$('#home').onclick=()=>{switchMode(false);go(0,true)};
$('#next').onclick=()=>go((goal??active)+1);$('#prev').onclick=()=>go((goal??active)-1);
function show(html,label){clearTimeout(timer);lenis.stop();modal.setAttribute('aria-label',label);$('article').innerHTML=html;modal.showModal();
 if(!reduced.matches){
 const state={p:0},art=$('article img');
 if(art)gsap.fromTo(state,{p:0},{p:1,duration:.58,ease:'none',onUpdate(){
 const rotation=segment(state.p,0,.25),explosion=segment(state.p,.25,.65),lensEntry=segment(state.p,.65,1);
 gsap.set(art,{rotation:-2*(1-rotation),scale:.84+.12*explosion+.04*lensEntry,opacity:.65+.35*rotation})
 }})
 }}
function view(i){const id=order[i];show('<img src="art/'+id+'.jpg" alt="'+descriptions[id]+'">'+names[id]+'<br><a href="'+pins[id]+'" target="_blank" rel="noopener">Original pin ↗</a>',names[id])}
$('#expand').onclick=()=>view(active);
$('#info').onclick=()=>show('<h2>Forma®</h2><p>Poster Archive brings together fifteen studies in type and image, from Riviera travel prints to reimagined classical sculpture.</p><p>Select Exhibit for full-screen prints, Gallery for the fan or Grid for the complete collection. Scroll, swipe or use the arrow keys to browse. Open a poster to see the full artwork and its original pin.</p><small>Titles are editorial labels. Artwork belongs to its respective creators.</small>','About Forma');
$('#closeBtn').onclick=()=>modal.close();modal.onclose=()=>lenis.start();
addEventListener('keydown',e=>{if(modal.open||gridMode)return;
 if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();go(e.key==='Home'?0:e.key==='End'?14:(goal??active)+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))}
});
stage.onpointerdown=e=>{drag=[e.clientX,e.clientY];ignore=false};
stage.onpointermove=e=>{if(e.pointerType==='mouse'){tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1}};
stage.onpointerleave=()=>{tx=ty=0};stage.onpointercancel=()=>drag=null;
addEventListener('pointerup',e=>{if(!drag)return;const dx=e.clientX-drag[0];if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.clientY-drag[1])){ignore=true;go(active-Math.sign(dx))}drag=null});
addEventListener('wheel',()=>goal=null,{passive:true});
addEventListener('scroll',()=>{clearTimeout(timer);if(!gridMode&&!modal.open)timer=setTimeout(()=>{if(Math.abs(scrollY/step-active)>.002)go(active)},180)});
addEventListener('resize',()=>{if(!gridMode)render()});
gsap.ticker.add((t,ms)=>{
 lenis.raf(t*1000);if(gridMode||modal.open)return;
 const p=Math.min(14,Math.max(0,scrollY/step)),nx=reduced.matches?0:damp(x,tx,5,ms/1000),ny=reduced.matches?0:damp(y,ty,5,ms/1000);
 if(p===pos&&Math.abs(nx-x)+Math.abs(ny-y)<.0001)return;
 pos=reduced.matches?Math.round(p):p;x=nx;y=ny;render();drawExhibit()
});
render();
