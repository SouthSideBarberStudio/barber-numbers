(()=>{
  // Avoid running twice when older cached HTML and the current HTML both include this file.
  if(window.__barberNumbersUiBootstrap)return;
  window.__barberNumbersUiBootstrap=true;
  const ICON='./Icono%20de%20barber%C3%ADa%20y%20crecimiento%20financiero%20(1).png?v=15';
  const BASE='https://cdn.jsdelivr.net/gh/SouthSideBarberStudio/barber-numbers@6e962c2c701cbab2fe8b567ea4ad78145b8e8151/ui-enhancements.js';
  const css=document.createElement('style');
  css.textContent=`.brandbar .logo{object-fit:cover;border-radius:14px}.tabs{z-index:20}@media(min-width:900px){main{max-width:1120px;padding:32px 32px 110px}.brandbar{margin-bottom:24px}.brandbar .logo{width:62px;height:62px}#homeDashboard{max-width:1080px;margin:12px auto 24px}.home-spark{height:130px}.weekday-chart{max-height:360px}.tabs{width:min(900px,calc(100% - 48px))}.card{padding:20px}.auth{margin:60px auto}.grid{gap:12px}}@media(min-width:700px) and (max-width:899px){main{max-width:900px;padding:24px 24px 105px}.tabs{width:min(820px,calc(100% - 40px))}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}`;
  document.head.appendChild(css);
  function pinLogo(){
    const url=new URL(ICON,location.href).href;
    document.querySelectorAll('.brandbar .logo').forEach(image=>{if(image.getAttribute('src')!==ICON)image.setAttribute('src',ICON);image.alt='Icono de barbería y crecimiento financiero'});
    document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(link=>{if(link.href!==url)link.href=url});
  }
  pinLogo();
  new MutationObserver(pinLogo).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  function showExpenses(fromDay=false){
    const expenses=document.getElementById('expensesView');
    if(!expenses)return;
    if(typeof window.showTab==='function')window.showTab('day');
    if(fromDay&&typeof window.prepareExpensesView==='function')window.prepareExpensesView();
    else if(typeof window.renderExpenses==='function')window.renderExpenses();
    ['homeDashboard','workersPanel','dayView','weekView','monthView'].forEach(id=>{const view=document.getElementById(id);if(view)view.hidden=true});
    expenses.hidden=false;
    document.querySelectorAll('#appView .tabs button').forEach(button=>button.classList.toggle('on',button.id==='tabExpenses'));
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.id==='tabExpenses'||button.id==='openExpenses'){
      event.preventDefault();event.stopImmediatePropagation();showExpenses(button.id==='openExpenses');return;
    }
    if(button.id==='openEmployees'){
      event.preventDefault();event.stopImmediatePropagation();document.getElementById('tabWorkers')?.click();return;
    }
    if(button.closest('#appView .tabs')){
      const expenses=document.getElementById('expensesView');
      if(expenses)expenses.hidden=true;
      document.getElementById('tabExpenses')?.classList.remove('on');
    }
  },true);
  const arrangeTabs=()=>{
    const tabs=document.querySelector('#appView .tabs');
    if(!tabs)return false;
    const order=['tabHome','tabDay','tabExpenses','tabWeek','tabMonth','tabWorkers'].map(id=>tabs.querySelector(`#${id}`));
    if(order.some(button=>!button||!button.querySelector('.nav-icon')))return false;
    order.forEach(button=>tabs.appendChild(button));
    return true;
  };
  const tabsObserver=new MutationObserver(()=>{if(arrangeTabs())tabsObserver.disconnect()});
  tabsObserver.observe(document.documentElement,{childList:true,subtree:true});
  if(arrangeTabs())tabsObserver.disconnect();
  setTimeout(()=>tabsObserver.disconnect(),10000);
  const script=document.createElement('script');
  script.src=BASE;script.async=true;
  script.onerror=()=>console.error('No se pudo cargar la interfaz de Barber Numbers. Comprueba la conexión o permite cdn.jsdelivr.net.');
  document.head.appendChild(script);
})();
