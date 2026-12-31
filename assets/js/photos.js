/* Si falta una foto en assets/, la galería usa las que sí existen; si no hay ninguna, muestra un rodamiento en los colores de la marca en vez de un icono roto. */
{const T=Math.PI*2,PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="#2a271b"/><g fill="none" stroke="#6b6744" stroke-width="2"><circle cx="200" cy="125" r="74"/><circle cx="200" cy="125" r="42"/>'+[...Array(10)].map((_,i)=>`<circle cx="${200+58*Math.cos(i*T/10)}" cy="${125+58*Math.sin(i*T/10)}" r="13"/>`).join('')+'</g></svg>');
addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG'||i.src===PH)return;
  const h=i.closest('.hero-photo');if(h&&!i.dataset.fx&&!i.closest('.cap')){i.dataset.fx=1;i.style.setProperty('--foto','72%');i.src='assets/caterpillar/site.jpg';i.alt='Lizvy at Caterpillar';h.querySelector('.cap').style.display='none';return}
  const m=i.closest('.media,.gal'),t=i.closest('.ph');
  if(m&&t&&m.contains(t)&&!t.classList.contains('gone')){t.classList.add('gone');const v=[...m.children].filter(c=>!c.classList.contains('gone'));
    v.forEach(c=>c.classList.remove('main'));if(v.length){(v.find(c=>c.classList.contains('ph'))||v[0]).classList.add('main')}else m.firstElementChild.classList.add('solo');
    const cp=m.parentElement.querySelector('.mcap');if(cp)cp.style.display='none'}
  i.src=PH;i.style.objectFit='cover';i.closest('.contain')?.classList.remove('contain')},true)}
