const exhibition=$('#exhibit');
const series=[
 ['Discipline','Marble & motion','Sculpture','f4c51d','142e76'],
 ['Verge','A solitary threshold','Surrealism','212734','ffdfae'],
 ['Monaco','The harbour circuit','Travel','b1deed','9f2617'],
 ['Neon','Classical remix','Sculpture','102354','e6cb57'],
 ['Heaven','Beyond the columns','Collage','e7e1d5','294d86'],
 ['Oyster','A study in time','Objects','540c18','f0d7ad'],
 ['Above','Looking skyward','Architecture','e4e6ed','232632'],
 ['Hours','Scenes after dark','Cinema','101114','e2ceac'],
 ['Bordo','Three colour fields','Colour','671520','f2dfc0'],
 ['Freedom','A portrait divided','Collage','d8cebb','201e24'],
 ['Casino','The letter M','Travel','8a1b19','f4e3bf'],
 ['Prism','Street signals','Objects','1062ad','fff4db'],
 ['David','A modern antiquity','Sculpture','103c32','ffc150'],
 ['Torino','The equestrian print','Engraving','eeeef2','1646a1'],
 ['Flight','Cranes and clouds','Illustration','a3180f','ffe3ab']
];
let exhibiting=false,last=-1,peek=false;
function panel(){
 const el=document.createElement('div');el.className='panel';
 el.innerHTML='<div class="word"></div><div class="disc"></div><div class="print"><img alt=""></div><div class="legend"><small></small><h2></h2></div><div class="folio"></div>';
 exhibition.append(el);return el
}
const base=panel(),incoming=panel();
function paint(el,i){
 if(el.dataset.index==i)return;
 el.dataset.index=i;
 const [word,label,category,bg,ink]=series[i];
 el.style.setProperty('--ground','#'+bg);el.style.setProperty('--ink','#'+ink);
 el.querySelector('.word').textContent=word;
 el.querySelector('.legend small').textContent='Nº '+pad(i+1)+'   /   '+category;
 el.querySelector('h2').textContent=label;
 el.querySelector('.folio').textContent=pad(i+1)+' / 15';
 el.querySelector('img').src='previews/'+order[i]+'.webp';
}
function fit(){
 for(const el of [base,incoming]){
 const word=el.firstChild;
 if(word.offsetWidth)word.style.transform='scaleX('+(.94*innerWidth/word.offsetWidth)+')';
 }
}
function drawExhibit(){
 if(!exhibiting||gridMode)return;
 const i=Math.floor(pos),f=pos-i;
 if(i!==last){paint(base,i);paint(incoming,wrap(i+1));fit();last=i}
 const edge=100*(1-f);
 incoming.style.clipPath=peek&&f===0?'inset(var(--top) var(--right) var(--bottom) var(--left))':'inset('+edge+'% 0 0)';
 document.body.style.setProperty('--ink','#'+series[f>.94?wrap(i+1):i][4]);
 $('footer').style.color='#'+series[f>.055?wrap(i+1):i][4];
 for(const el of [base,incoming]){
 const angle=[-5,4,-3,6][Number(el.dataset.index)%4];
 el.querySelector('.print').style.transform='translate(-50%,-50%) rotate('+ (angle+x*2)+'deg) rotateY('+x*12+'deg) rotateX('+(-y*9)+'deg)';
 }
}
function choose(mode){
 exhibiting=mode==='show';document.body.classList.toggle('exhibiting',exhibiting);
 switchMode(mode==='grid');
 for(const id of ['show','gallery','grid'])$('#'+id).setAttribute('aria-pressed',mode===id);
 last=-1;peek=false;if(mode==="gallery")render();drawExhibit()
}
for(const id of ['show','gallery','grid'])$('#'+id).onclick=()=>choose(id);
$('#home').onclick=()=>{choose('show');go(0,true)};
exhibition.onpointermove=e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return;
 tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1;
 peek=!e.target.closest('.print')&&e.clientY>90&&e.clientY<innerHeight-90;
 const w=Math.min(105,innerWidth*.09),h=w*.69;
 for(const [key,n] of Object.entries({top:e.clientY-h,right:innerWidth-e.clientX-w,bottom:innerHeight-e.clientY-h,left:e.clientX-w}))incoming.style.setProperty('--'+key,n+'px');
 drawExhibit()
};
exhibition.onpointerleave=()=>{tx=ty=0;peek=false;drawExhibit()};
exhibition.onpointerdown=stage.onpointerdown;exhibition.onpointercancel=stage.onpointercancel;
exhibition.onclick=e=>{if(!ignore)e.target.closest('.print')?view(active):go(active+1);ignore=false};
addEventListener('resize',fit);document.fonts.ready.then(fit);
choose('show');
