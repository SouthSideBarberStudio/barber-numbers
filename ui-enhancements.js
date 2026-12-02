(()=>{ 
  const ICON='./Icono%20de%20barber%C3%ADa%20y%20crecimiento%20financiero%20(1).png?v=10';
  const base='https://cdn.jsdelivr.net/gh/SouthSideBarberStudio/barber-numbers@6e962c2c701cbab2fe8b567ea4ad78145b8e8151/ui-enhancements.js';
  function pin(){const url=new URL(ICON,location.href).href;document.querySelectorAll('.brandbar .logo').forEach(i=>{if(i.getAttribute('src')!==ICON)i.setAttribute('src',ICON);i.alt='Icono de barbería y crecimiento financiero';});document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(l=>l.href=url)}
  pin();new MutationObserver(pin).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  const s=document.createElement('script');s.src=base;s.async=true;s.onload=()=>console.info('Interfaz Barber Numbers restaurada');s.onerror=()=>console.error('No se pudo cargar el diseño restaurado');document.head.appendChild(s);
})();
