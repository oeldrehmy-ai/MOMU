// خلفية بتتغير وتتحرك مع التمرير
(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene=document.createElement('div'), move=document.createElement('div');
  scene.className='scene'; move.className='move'; scene.setAttribute('aria-hidden','true');
  const layers=['bg1.jpg','bg2.jpg','bg3.jpg','bg4.jpg'].map(src=>{
    const l=document.createElement('i'); l.style.backgroundImage=`url("${src}")`; move.append(l); return l});
  scene.append(move); document.body.prepend(scene);
  let waiting=false;
  function update(){
    waiting=false;
    const max=document.documentElement.scrollHeight-innerHeight;
    const p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
    const n=Math.min(layers.length-1,Math.floor(p*layers.length));
    layers.forEach((l,j)=>l.classList.toggle('on',j===n));
    if(!still) move.style.transform=`translateY(${40-p*80}px)`;
  }
  const ask=()=>{if(!waiting){waiting=true;requestAnimationFrame(update)}};
  addEventListener('scroll',ask,{passive:true}); addEventListener('resize',ask);
  new ResizeObserver(ask).observe(document.body);
  update();
})();
