// Calculadora de almas de Dark Souls: coste del nivel x = 0,02x³ + 3,06x² + 105,6x − 895 (desde el 12; antes, tabla)
(()=>{
 const en=document.documentElement.lang==='en';
 const T=[0,0,673,690,707,724,741,758,775,793,811,829],c=x=>x<12?T[x]:Math.round(.02*x**3+3.06*x*x+105.6*x-895);
 const a=document.getElementById('niv'),b=document.getElementById('obj'),h=document.getElementById('alm'),o=document.getElementById('agr');if(!a)return;
 const v=(x,d,m)=>Math.min(m,Math.max(d,Math.floor(+x.value)||d)),f=n=>n.toLocaleString(en?'en-GB':'es-ES',{useGrouping:'always'});
 const calc=()=>{
  const x=v(a,1,712),y=v(b,1,713),s=v(h,0,1e9);if(y<=x){o.textContent=en?'Your target level has to be higher than your current one.':'El nivel al que quieres llegar tiene que ser mayor que el tuyo.';return}
  let t=0;for(let i=x+1;i<=y;i++)t+=c(i);let n=x,r=s;while(n<713&&r>=c(n+1))r-=c(++n);
  o.innerHTML=en?`Going from level ${x} to ${y} costs <b>${f(t)} souls</b>.`+(s?t>s?` You need <b>${f(t-s)}</b> more.`:' You already have enough.':'')+(s&&n>x?` With what you have you can reach level <b>${n}</b>.`:''):`Del nivel ${x} al ${y} cuesta <b>${f(t)} almas</b>.`+(s?t>s?` Te faltan <b>${f(t-s)}</b>.`:' Ya tienes suficientes.':'')+(s&&n>x?` Con lo que llevas llegas al nivel <b>${n}</b>.`:'');
 };
 for(const e of [a,b,h])e.addEventListener('input',calc);calc();
})();
