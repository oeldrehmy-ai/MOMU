// تطوير MOMU: حطه آخر سكريبت في index.html
(()=>{
const INSTAGRAM='https://www.instagram.com/momu_.perfumes?cnvx=b3R4aHo1cngzcmNn'; // حط لينك صفحتك هنا
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=s=>document.querySelector(s), main=q('main'), grid=q('#grid');
const html=(tag,attrs,inner)=>{const e=document.createElement(tag);Object.assign(e,attrs);e.innerHTML=inner;return e};

document.head.append(html('style',{},`
body{padding-right:0!important}#side,#menu{display:none!important}section,h2,#order{scroll-margin-top:80px}
.bar{position:fixed;top:0;inset-inline:0;z-index:20;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 16px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;background:#070b0ae6;border-bottom:1px solid var(--line)}
.bar a:not(.btn){color:var(--ink);text-decoration:none}.bar a:hover{color:var(--gold)}
.bar button,.bar .cartbtn{position:static;padding:4px 12px;box-shadow:none}
.hero{min-height:85vh;display:grid;align-content:center;justify-items:center;text-align:center;gap:14px;position:relative;overflow:hidden}
.hero header{padding:40px 0 0}.hero img{width:min(100%,640px);border-radius:24px;border:1px solid var(--gold);animation:float 6s ease-in-out infinite}
.hero b{position:absolute;bottom:-10px;width:5px;height:5px;border-radius:50%;background:var(--gold);animation:rise 8s linear infinite}
@keyframes rise{to{transform:translateY(-85vh);opacity:0}}
.tools{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:20px}.tools input{max-width:420px}
.info2{margin:40px 0;text-align:center}.links{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}
dialog{width:min(92vw,420px);background:var(--card);color:var(--ink);border:1px solid var(--gold);border-radius:20px;text-align:center}
dialog::backdrop{background:#000c}dialog img{width:100%;max-height:50vh;object-fit:contain}
.load{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:#070b0a;font:700 56px Amiri,serif;color:var(--gold);transition:opacity .6s}`));

const load=html('div',{className:'load'},'MOMU');document.body.append(load);
setTimeout(()=>{load.style.opacity=0;setTimeout(()=>load.remove(),600)},900);

// الشريط
const bar=html('nav',{className:'bar'},'<a href="#home">الرئيسية</a><a href="#title">الكولكشن</a><a href="#about">من نحن</a><a href="#contact">تواصل معنا</a><button class="alt">English</button>');
bar.append(q('.cartbtn'));document.body.prepend(bar);

// الواجهة
const hero=html('section',{className:'hero',id:'home'},'<p>أهلاً بيك في MOMU، اختار العطر اللي يعبّر عنك</p><img src="bg1.jpg" alt="MOMU Parfum"><a class="btn" href="#title">استكشف الكولكشن</a>');
hero.prepend(q('header'));
for(let n=0;n<14&&!still;n++){const b=document.createElement('b');b.style.cssText=`left:${n*7+3}%;animation-delay:-${n*1.7%8}s`;hero.append(b)}
main.prepend(hero);

// الفلاتر والبحث
TITLES.both='Unisex';
const tools=html('div',{className:'tools'},'<input type="search" placeholder="ابحث باسم العطر" aria-label="ابحث باسم العطر">');
[['all','كل العطور'],['men','رجالي'],['women','حريمي'],['both','يونيسكس'],['boxes','بوكسات']].forEach(([c,t])=>{
  const b=html('button',{className:c==='all'?'':'alt'},t);b.dataset.c=c;b.onclick=()=>open_(c);tools.append(b)});
q('#title').after(tools);
const search=tools.querySelector('input');
const filter=()=>{const s=search.value.trim().toLowerCase();[...grid.children].forEach((c,j)=>c.hidden=!(V[j].name+' '+(V[j].desc||'')).toLowerCase().includes(s))};
search.oninput=filter;

// التفاصيل وظهور الكروت
const box=document.createElement('dialog');document.body.append(box);
const details=x=>{const add=el('button','أضف للسلة','',()=>{change(x.name,1);box.close()});
  box.replaceChildren(photo(x),el('h2',x.name),el('p',x.desc||''),el('p',x.price+' جنيه','price'),add,el('button','إغلاق','alt',()=>box.close()));box.showModal()};
const io=new IntersectionObserver(list=>list.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  if(!still)e.target.animate([{opacity:0,transform:'translateY(40px) scale(.95)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'})}),{threshold:.1});
const cards=()=>{[...grid.children].forEach((c,j)=>{c.append(el('button','التفاصيل','alt',()=>details(V[j])));io.observe(c)});filter()};
new MutationObserver(cards).observe(grid,{childList:true});cards();

// من نحن والتواصل
const about=html('section',{className:'box info2',id:'about'},'<h2>عن MOMU</h2><p>في MOMU بنؤمن إن العطر جزء من شخصيتك. اختارنا لك تشكيلة رجالي وحريمي ويونيسكس وبوكسات هدايا، عشان تلاقي ريحتك المميزة.</p>');
const contact=html('footer',{className:'box info2',id:'contact'},`<h2>تواصل معنا</h2><div class="links"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${SHOP.whatsapp}">WhatsApp</a>${INSTAGRAM?`<a class="btn" target="_blank" rel="noopener" href="${INSTAGRAM}">Instagram</a>`:''}</div><p dir="ltr">${SHOP.vodafone}</p><p>© MOMU Perfume</p>`);
main.append(about,contact);io.observe(about);io.observe(contact);

// عربي / English
const EN={'الرئيسية':'Home','الكولكشن':'Collection','من نحن':'About Us','تواصل معنا':'Contact','السلة (':'Cart (','أهلاً بيك في MOMU، اختار العطر اللي يعبّر عنك':'Welcome to MOMU. Find the scent that speaks for you','استكشف الكولكشن':'Explore Collection','كل العطور':'All','رجالي':'Men','حريمي':'Women','يونيسكس':'Unisex','بوكسات':'Boxes','أضف للسلة':'Add to Cart','التفاصيل':'View Details','إغلاق':'Close','السابق':'Previous','التالي':'Next','سلة التسوق':'Your Cart','إتمام الطلب':'Checkout','السلة فاضية، اختار عطرك.':'Your cart is empty.','حذف':'Remove','اختار طريقة الدفع وهنحوّلك على واتساب لتأكيد الطلب:':'Choose a payment method to confirm on WhatsApp:','فودافون كاش':'Vodafone Cash','إنستا باي':'InstaPay','الدفع عند الاستلام':'Cash on Delivery','عن MOMU':'About MOMU','ضيف عطر للسلة الأول.':'Add a perfume first.','اكتب الاسم والموبايل والعنوان الأول.':'Enter your name, mobile and address.','الاسم':'Name','رقم الموبايل':'Mobile number','ابحث باسم العطر':'Search by name'};
EN[about.querySelector('p').textContent]='At MOMU we believe a scent is part of who you are. Explore our men, women, unisex and gift box collections.';
let en=false;
const tr=s=>EN[s]||s.replace('الإجمالي:','Total:').replace('جنيه','EGP');
const translate=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.parentElement.closest('script,style'))continue;
    if(en){n.ar??=n.nodeValue;const t=tr(n.ar);if(n.nodeValue!==t)n.nodeValue=t}else if(n.ar!=null)n.nodeValue=n.ar}
  document.querySelectorAll('[placeholder]').forEach(i=>{i.dataset.ar??=i.placeholder;i.placeholder=en?EN[i.dataset.ar]||i.dataset.ar:i.dataset.ar})};
const lang=bar.querySelector('button');
new MutationObserver(()=>{if(en)translate()}).observe(document.body,{childList:true,subtree:true});
lang.onclick=()=>{en=!en;document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';translate();lang.textContent=en?'عربي':'English'};
})();
