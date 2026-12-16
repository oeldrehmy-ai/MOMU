const $=id=>document.getElementById(id), P=PRODUCTS;
let i=0, cart={}, V=P; // V = العطور المعروضة حسب الكولكشن
// السلة محفوظة للجلسة بس (sessionStorage): تفضل لو عملت Refresh وتتمسح لما تقفل الصفحة
try{localStorage.removeItem('momo-cart');cart=JSON.parse(sessionStorage.getItem('momo-cart'))||{}}catch(e){}
for(const k in cart) if(!P.some(x=>x.name===k)) delete cart[k];
function el(tag,text='',cls='',fn){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;return e}
// صورة العطر، ولو مش موجودة تظهر زجاجة مرسومة
function photo(x){const m=el('img');m.alt=x.name;
  // لو الصورة مش لاقيها بيجرّب امتدادات تانية (jpg/png/webp وحروف كبيرة) قبل الزجاجة المرسومة
  const base=String(x.img||'').replace(/\.[^./]+$/,''), exts=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP'], enc=s=>/%/.test(s)?s:encodeURI(s);let k=0;
  m.onerror=()=>{if(k<exts.length)m.src=enc(base+'.'+exts[k++]);else m.replaceWith(el('div','MOMO','bottle'))};
  m.src=enc(String(x.img||''));return m}
function show(k){i=(k+V.length)%V.length;const x=V[i];
  $('name').textContent=x.name;$('desc').textContent=x.desc||'';$('price').textContent=x.price+' جنيه';
  $('pic').replaceChildren(photo(x));
  const s=$('show');s.classList.remove('in');void s.offsetWidth;s.classList.add('in');
  [...$('grid').children].forEach((c,j)=>c.classList.toggle('on',j===i))}
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const items=()=>Object.entries(cart).map(([k,q])=>({...P.find(x=>x.name===k),q}));
const total=()=>items().reduce((s,x)=>s+x.price*x.q,0);
function change(k,d){cart[k]=(cart[k]||0)+d;if(cart[k]<1)delete cart[k];draw()}
// ===== مصاريف الشحن حسب كلمة في العنوان (عدّل الأسعار من هنا) =====
const RATES=[['شرقية',50],['قاهرة',80],['غربية',100],['دقهلية',95],['جيزة',100],['إسماعيلية',70],['إسكندرية',120],['كفر الشيخ',110],['طنطا',100],['بني سويف',120],['بحيرة',120]];
// توحيد الكتابة (ة/ه، أ/إ/ا، ى/ي، التشكيل) عشان المطابقة تشتغل بأي شكل
const norm=s=>String(s).toLowerCase().replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ');
// لو العنوان فيه أكتر من محافظة بنحسب الأعلى. لو مفيش ولا واحدة بيرجع null
function shipping(addr){const a=norm(addr),hit=RATES.filter(([k])=>a.includes(norm(k)));return hit.length?Math.max(...hit.map(h=>h[1])):null}
function totals(){const g=total(),s=count()?shipping($('ca').value):null;
  $('ship').textContent=!count()?'':s===null?'اكتب عنوانك بالكامل (فيه المحافظة) علشان نحسب مصاريف الشحن.':'مصاريف الشحن: '+s+' جنيه';
  $('total').textContent='الإجمالي: '+(g+(s||0))+' جنيه'+(count()&&s===null?' (من غير الشحن)':'')}
function draw(){
  const rows=items().map(x=>{const r=el('div','','row');
    r.append(el('span',x.name+' × '+x.q),el('span',x.price*x.q+' جنيه'),el('button','+','alt',()=>change(x.name,1)),el('button','−','alt',()=>change(x.name,-1)),el('button','حذف','alt',()=>change(x.name,-x.q)));return r});
  $('cart').replaceChildren(...(rows.length?rows:[el('p','السلة فاضية، اختار عطرك.')]));
  totals();$('count').textContent=count();$('msg').textContent='';
  try{sessionStorage.setItem('momo-cart',JSON.stringify(cart))}catch(e){}}
const PAYS={'فودافون كاش':()=>'حوّل على فودافون كاش '+SHOP.vodafone+' وابعت صورة التحويل في الشات.','إنستا باي':()=>'حوّل على إنستا باي '+SHOP.instapay+' وابعت صورة التحويل في الشات.','الدفع عند الاستلام':()=>'هتدفع كاش لما الطلب يوصلك.'};
// الضغط على طريقة الدفع يفتح شات واتساب برسالة الطلب جاهزة
document.querySelectorAll('[data-pay]').forEach(b=>b.onclick=()=>{
  const [n,p,a]=['cn','cp','ca'].map(id=>$(id).value.trim()), v=b.dataset.pay;
  if(!count()){$('msg').textContent='ضيف عطر للسلة الأول.';return}
  if(!n||!p||!a){$('msg').textContent='اكتب الاسم والموبايل والعنوان الأول.';return}
  const s=shipping(a);
  const t=['أهلاً، أنا طلبت من متجر MOMO Perfume:',...items().map(x=>'- '+x.name+' × '+x.q+' = '+x.price*x.q+' جنيه'),'مصاريف الشحن: '+(s===null?'هتتحدد معاك على واتساب':s+' جنيه'),'الإجمالي: '+(total()+(s||0))+' جنيه'+(s===null?' (من غير الشحن)':''),'عاوز أدفع: '+v,'الاسم: '+n,'الموبايل: '+p,'العنوان: '+a].join('\n');
  const l=document.createElement('a');l.href='https://wa.me/'+SHOP.whatsapp+'?text='+encodeURIComponent(t);l.target='_blank';l.rel='noopener';document.body.append(l);l.click();l.remove();
  const done='اتفتح واتساب برسالة الطلب، دوس إرسال. '+PAYS[v]();
  // الطلب خلص: بنفضّي السلة والبيانات عشان الصفحة تبقى جديدة
  cart={};['cn','cp','ca'].forEach(id=>$(id).value='');draw();$('msg').textContent=done});
// type في products.js: 'men' أو 'women' أو 'both'
const TITLES={all:'كل العطور',men:'For Men',women:'For Women',boxes:'Perfume Boxes'};
// بيقبل 'men' أو 'For Men' وبأي حالة حروف
const kind=x=>{const t=String(x.type||'').toLowerCase().replace(/^\s*for\s+/,'').trim();return t.includes('box')?'boxes':t};
function open_(c){
  V=c==='all'?P:P.filter(x=>kind(x)===c||(kind(x)==='both'&&c!=='boxes'));
  $('title').textContent=TITLES[c];
  $('grid').replaceChildren(...V.map((x,j)=>{const card=el('article','','card'), m=el('button','','thumb',()=>{show(j);$('show').scrollIntoView({block:'center'})});
    m.setAttribute('aria-label','عرض '+x.name);m.append(photo(x));
    card.append(m,el('h3',x.name),el('p',x.price+' جنيه'),el('button','أضف للسلة','',()=>change(x.name,1)));return card}));
  $('show').hidden=$('arrows').hidden=!V.length;$('empty').hidden=!!V.length;
  if(V.length)show(0);
  document.querySelectorAll('[data-c]').forEach(n=>n.classList.toggle('alt',n.dataset.c!==c));
  $('side').classList.remove('open')}
document.querySelectorAll('[data-c]').forEach(n=>n.onclick=()=>{open_(n.dataset.c);scrollTo({top:0})});
$('menu').onclick=()=>$('side').classList.toggle('open');
$('ca').oninput=totals;
$('add').onclick=()=>change(V[i].name,1);
$('prev').onclick=()=>show(i-1);$('next').onclick=()=>show(i+1);
let sx=0;$('show').ontouchstart=e=>sx=e.touches[0].clientX;
$('show').ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)show(i+(d>0?1:-1))};
open_('all');draw();
