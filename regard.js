/* Les yeux suivent la souris : chaque pupille d'un SVG écrit dans la page porte la classe « pu ». */
addEventListener('pointermove',e=>{
  for(const p of document.querySelectorAll('svg .pu')){
    p.removeAttribute('transform');
    const b=p.getBoundingClientRect();if(!b.width)continue;
    const x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,l=Math.hypot(x,y)||1,m=Math.min(1,l/120)*5;
    p.setAttribute('transform',`translate(${x/l*m} ${y/l*m})`);
  }
},{passive:true});
