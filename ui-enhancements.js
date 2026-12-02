(()=>{
  const BASE='https://cdn.jsdelivr.net/gh/SouthSideBarberStudio/barber-numbers@6e962c2c701cbab2fe8b567ea4ad78145b8e8151/ui-enhancements.js';
  const baseScript=document.createElement('script');
  baseScript.src=BASE;
  baseScript.onload=()=>{
    const $=id=>document.getElementById(id);
    let tries=0,observer=null;
    function foldWorkers(){
      const list=$('workers');if(!list)return;
      Array.from(list.querySelectorAll(':scope > .worker')).forEach((worker,index)=>{
        if(worker.parentElement?.classList?.contains('worker-fold'))return;
        const name=worker.querySelector('[data-worker-name]')?.value?.trim()||`Empleado ${index+1}`;
        const details=document.createElement('details');
        details.className='worker-fold';
        const summary=document.createElement('summary');summary.textContent=name;
        details.appendChild(summary);worker.before(details);details.appendChild(worker);
      });
    }
    function setup(){
      const app=$('appView'),tabs=app?.querySelector('.tabs'),workers=$('workers');
      if(!app||!tabs||!$('tabHome')||!$('tabWorkers'))return false;
      // Mantener dashboard y funcionalidades del commit previo a ventas de productos;
      // aquí solo ajustamos el orden solicitado.
      ['tabHome','tabWorkers','tabDay','tabWeek','tabMonth'].forEach(id=>{const b=$(id);if(b)tabs.appendChild(b)});
      foldWorkers();
      if(workers&&!observer){observer=new MutationObserver(foldWorkers);observer.observe(workers,{childList:true});}
      if(!app.dataset.workerNameSync){
        app.dataset.workerNameSync='true';
        document.addEventListener('input',e=>{
          if(!e.target?.matches?.('[data-worker-name]'))return;
          const summary=e.target.closest('.worker-fold')?.querySelector(':scope > summary');
          if(summary)summary.textContent=e.target.value.trim()||'Empleado';
        });
      }
      return true;
    }
    const timer=setInterval(()=>{if(setup()||++tries>120)clearInterval(timer)},100);
  };
  baseScript.onerror=()=>console.error('No se pudo cargar el diseño base del dashboard.');
  document.head.appendChild(baseScript);
})();
