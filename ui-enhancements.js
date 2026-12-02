(()=>{
  // Immutable, known-good dashboard implementation with Inicio and Empleados.
  const BASE='https://cdn.jsdelivr.net/gh/SouthSideBarberStudio/barber-numbers@6e962c2c701cbab2fe8b567ea4ad78145b8e8151/ui-enhancements.js';
  // Keep the approved app artwork pinned to the same asset everywhere.
  const ICON='./Icono%20de%20barber%C3%ADa%20y%20crecimiento%20financiero%20(1).png?v=7';
  const absoluteIcon=()=>new URL(ICON,location.href).href;
  function pinLogo(){
    const icon=absoluteIcon();
    document.querySelectorAll('.brandbar .logo').forEach(image=>{
      if(image.getAttribute('src')!==ICON)image.setAttribute('src',ICON);
      if(image.alt!=='Icono de barbería y crecimiento financiero')image.alt='Icono de barbería y crecimiento financiero';
    });
    document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(link=>{
      if(link.href!==icon)link.href=icon;
    });
  }
  pinLogo();
  const observer=new MutationObserver(pinLogo);
  observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  const base=document.createElement('script');
  base.src=BASE;base.async=true;
  base.onerror=()=>console.error('No se pudo cargar el diseño del dashboard.');
  document.head.appendChild(base);
})();
