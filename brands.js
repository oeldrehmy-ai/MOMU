// أقسام الماركات: لازم يتحط بعد pro.js
(()=>{
// الماركة بتتعرف من اسم العطر أو الصورة. تقدر تحددها بإيدك في products.js: brand:'Dior'
const RULES=[['Jean Paul Gaultier',/jean\s*paul/i],['Valentino',/valentino/i],['Creed',/creed/i],['Assaf',/assaf/i],
['Armani',/armani/i],['Tom Ford',/tom\s*ford/i],['Louis Vuitton',/louis\s*vuitton/i],['Ibrahim Al Qurashi',/ibraq|qurashi/i],
['Viktor&Rolf',/viktor/i],['Yves Saint Laurent',/ysl|yves\s*saint/i],['Hersh',/hersh/i],['Kayali',/kayali/i],['Kilian',/kilian/i],
['Parfums de Marly',/marle?y/i],['Billie Eilish',/eilish/i],['Gucci',/gucci/i],['Chanel',/chanel/i],['Dolce & Gabbana',/dolce/i],
['Dior',/dior|doir|sauvage|j'?adore/i],['Mancera',/mancera/i],['Lattafa',/lattafa/i],['Carolina Herrera',/carolina/i],
['Nasomatto',/nasomatto/i],['Azzaro',/azzaro/i],['Xerjoff',/xerjof/i],['Rasasi',/rasasi|hawas/i],['Versace',/versace/i],['De Marly',/De marly/i]];
const brandOf=x=>x.brand||(RULES.find(([,r])=>r.test(x.name+' '+x.img))||['Other'])[0];
const CATS=[['all','كل العطور'],['men','For Men'],['women','For Women'],['both','Unisex'],['boxes','Perfume Boxes']];
let brand=null;
const INFO={"Jean Paul Gaultier": ". Le Male و La Belle دار فرنسية جريئة، مشهورة بزجاجات على شكل الجسم وعطور .", "Valentino": "أناقة إيطالية من روما تمزج الكلاسيكية بروح الشباب.", "Creed": ". 1760 دار عطور عريقة ترجع جذورها لسنة Aventus ، وأيقونتها ", "Assaf": "دار عطور عربية بتشكيلات وأطقم ذات طابع فاخر.", "Armani": "بساطة إيطالية راقية في كل تفصيلة.", "Tom Ford": "فخامة أمريكية جريئة وحضور قوي.", "Louis Vuitton": "دار فرنسية فاخرة، عطورها مستوحاة من السفر.", "Ibrahim Al Qurashi": "اسم عربي معروف في العود والعطور الشرقية.", "Viktor&Rolf": "دار هولندية مبتكرة بلمسة فنية.", "Yves Saint Laurent": "رمز الأناقة الباريسية الجريئة.", "Hersh": "عطور بطابع أنثوي حلو وعصري.", "Kayali": "أسستها منى قطان، وعطورها معمولة علشان تتخلط ببعض.", "Kilian": "فخامة باريسية مستوحاة من إرث صناعة الكونياك.", "Parfums de Marly": "دار فرنسية مستوحاة من فخامة البلاط الملكي في القرن الـ18.", "Billie Eilish": "عطور المغنية بيلي إيليش بروح دافية وشبابية.", "Gucci": "إبداع إيطالي يجمع التراث بالجرأة.", "Chanel": "أيقونة الأناقة الفرنسية الخالدة.", "Dolce & Gabbana": "روح صقلية والبحر المتوسط في زجاجة.", "Dior": " . Sauvage لـ J’adore دار فرنسية رمز للرقي، من  ", "Mancera": "دار باريسية بعطور مركزة ذات طابع شرقي.", "Lattafa": "دار إماراتية مشهورة بعطور شرقية غنية.", "Carolina Herrera": ". Good Girl أناقة نيويورك الأنثوية، وصاحبة ", "Nasomatto": "دار مستقلة من أمستردام بعطور مركزة وغامضة.", "Azzaro": "روح فرنسية متوسطية مليانة طاقة.", "Xerjoff": "دار إيطالية فاخرة تهتم بأدق التفاصيل والخامات.", "Rasasi": ". Hawas دار إماراتية عريقة، وصاحبة سلسلة ", "Versace": "جرأة إيطالية وبريق لافت.", "Other": "تشكيلة مختارة من العطور."};
const money=x=>(x.oldPrice?'<s>'+x.oldPrice+' جنيه</s> ':'')+'<span>'+x.price+' جنيه</span>';
const priced=(e,x)=>{e.innerHTML=money(x);return e};

document.head.append(Object.assign(document.createElement('style'),{textContent:`
#title{scroll-margin-top:calc(var(--bar,70px) + 90px)}
#back{display:block;position:sticky;top:calc(var(--bar,70px) + 10px);z-index:15;width:max-content;margin:0 auto 14px;padding:13px 34px;font-size:18px;background:#0a1b19f0;box-shadow:0 10px 28px #000a}
#back:hover{background:#17352f}
s{opacity:.55;font-size:.75em;margin-inline-end:6px}
.promo{text-align:center;margin:0 0 18px;border-color:var(--gold)}.promo p{margin:0}
.binfo{text-align:center;max-width:620px;margin:0 auto 18px;font-size:18px;color:var(--mute)}
.cap p{margin:4px 0;font-size:14px;line-height:1.6}
#grid{grid-template-columns:repeat(auto-fill,minmax(min(270px,100%),1fr));gap:24px}
#grid .thumb{height:350px}#grid .card h3{font-size:23px}#grid .card p{font-size:19px}
#brands{margin:10px 0 46px;direction:ltr;text-align:center}
.stage{position:relative;height:460px;overflow:hidden;touch-action:pan-y;user-select:none}
.slide{position:absolute;top:18px;left:50%;width:min(300px,68vw);height:420px;margin-left:calc(min(300px,68vw) / -2);padding:0;overflow:hidden;border-radius:999px 999px 22px 22px;border:1px solid var(--line);background:#12302b;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .6s,filter .6s,border-color .6s}
.slide:hover{box-shadow:none}
.slide img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.slide .bottle{position:absolute;left:calc(50% - 75px);top:80px;color:var(--gold)}
.slide .cap{position:absolute;inset:auto 0 0;padding:70px 14px 20px;background:linear-gradient(transparent,#07100ef2 65%);color:var(--ink)}
.cap strong{display:block;font:700 28px/1.3 Amiri,serif;color:var(--gold)}
.slide.on{border-color:var(--gold);box-shadow:0 14px 40px #000b}
.ctrl{display:flex;justify-content:center;align-items:center;gap:22px;margin-top:8px}
.ctrl button{width:54px;height:54px;padding:0;font-size:28px;line-height:1}
.ctrl span{min-width:80px;font:700 20px Amiri,serif;color:var(--gold)}
`}));
const grid=$('grid'), tools=document.querySelector('.tools'), search=tools.querySelector('input');
const brands=el('div'); brands.id='brands'; grid.before(brands);
const back=el('button','← All Brands','alt',()=>{brand=null;search.value='';open_('all');$('title').scrollIntoView()});
back.id='back'; $('title').before(back);
if(SALE){const promo=el('div','','box promo');
  promo.append(el('h2','🎉 خصومات تصل حتى %20 من سعر المنتج'),el('p','أسعار العرض ظاهرة على كل العطور · New Year Sale'));
  back.before(promo)}

const about=el('p','','binfo'); $('title').after(about);
const inCat=(x,c)=>c==='all'||kind(x)===c;
function view(){
  const searching=!!search.value.trim(), home=!brand&&!searching;
  brands.hidden=!home; grid.hidden=home; back.hidden=!brand;
  $('show').hidden=$('arrows').hidden=home||!V.length;
  $('empty').hidden=home||!!V.length;
  tools.querySelectorAll('[data-c]').forEach(b=>b.hidden=!brand||!P.some(x=>brandOf(x)===brand&&inCat(x,b.dataset.c)));
}

// بنستبدل دالة فتح الكولكشن علشان تفلتر بالماركة كمان
open_=function(c){
  V=P.filter(x=>(!brand||brandOf(x)===brand)&&inCat(x,c));
  $('title').textContent=brand?brand:'Brands';
  about.textContent=brand?INFO[brand]||'':'';
  grid.replaceChildren(...V.map((x,j)=>{
    const card=el('article','','card'), m=el('button','','thumb',()=>{show(j);$('show').scrollIntoView({block:'center'})});
    m.setAttribute('aria-label','عرض '+x.name); m.append(photo(x));
    card.append(m,el('h3',x.name),priced(el('p'),x),el('button','أضف للسلة','',()=>change(x.name,1))); return card}));
  if(V.length) show(0);
  document.querySelectorAll('[data-c]').forEach(n=>n.classList.toggle('alt',n.dataset.c!==c));
  view();
};

// سلايدر الماركات
const names=[...new Set(P.map(brandOf))].sort();
const stage=el('div','','stage'), ctrl=el('div','','ctrl'), num=el('span');
let cur=0, startX=null, swiped=false;
const slides=names.map((name,k)=>{
  const list=P.filter(x=>brandOf(x)===name), b=el('button','','slide',()=>{
    if(swiped) return;
    if(k!==cur) return move(k);
    brand=name; search.value=''; open_('all'); $('title').scrollIntoView();
  });
  const cap=el('div','','cap'); cap.append(el('strong',name),el('p',INFO[name]||''),el('span',list.length+' Perfumes'));
  b.append(photo(list[0]),cap); stage.append(b); return b;
});
function move(k){
  const n=slides.length; cur=(k+n)%n;
  slides.forEach((b,j)=>{
    let d=(j-cur+n)%n; if(d>n/2) d-=n;
    const far=Math.abs(d);
    b.style.transform=`translateX(${d*68}%) scale(${1-Math.min(far,3)*.16})`;
    b.style.zIndex=10-Math.min(far,9);
    b.style.opacity=far>2?0:1;
    b.style.visibility=far>2?'hidden':'visible';
    b.style.filter=far?`brightness(${far===1?.55:.35})`:'none';
    b.classList.toggle('on',!far); b.tabIndex=far?-1:0;
  });
  num.textContent=(cur+1)+' / '+n;
}
const prev=el('button','‹','alt',()=>move(cur-1)), next=el('button','›','alt',()=>move(cur+1));
prev.setAttribute('aria-label','الماركة السابقة'); next.setAttribute('aria-label','الماركة التالية');
ctrl.append(prev,num,next); brands.append(stage,ctrl);
// سحب بالصباع أو الماوس، وأسهم الكيبورد
stage.onpointerdown=e=>{startX=e.clientX;swiped=false};
stage.onpointerup=e=>{if(startX===null)return;const d=e.clientX-startX;startX=null;if(Math.abs(d)>45){swiped=true;move(cur+(d<0?1:-1))}};
stage.onpointercancel=()=>startX=null;
brands.onkeydown=e=>{if(e.key==='ArrowRight')move(cur+1);else if(e.key==='ArrowLeft')move(cur-1);else return;e.preventDefault();slides[cur].focus({preventScroll:true})};
move(0);

// السعر القديم في العرض الكبير ونافذة التفاصيل
const baseShow=show;
show=k=>{baseShow(k);priced($('price'),V[i])};
new MutationObserver(()=>{const d=document.querySelector('dialog'), h=d.querySelector('h2'), p=d.querySelector('.price');
  const x=h&&P.find(y=>y.name===h.textContent); if(x&&p&&!p.querySelector('span')) priced(p,x)}).observe(document.querySelector('dialog'),{childList:true});
show(0);

// مكان الزرار الثابت تحت الشريط العلوي
const bar=document.querySelector('.bar');
if(bar) new ResizeObserver(()=>document.documentElement.style.setProperty('--bar',bar.offsetHeight+'px')).observe(bar);

search.addEventListener('input',view);
open_('all');
})();
