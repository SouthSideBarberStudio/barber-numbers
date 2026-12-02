(()=>{
  const BASE='https://cdn.jsdelivr.net/gh/SouthSideBarberStudio/barber-numbers@6e962c2c701cbab2fe8b567ea4ad78145b8e8151/ui-enhancements.js';
  const $=id=>document.getElementById(id);
  const ORDER=[['tabHome','⌂','Inicio','home'],['tabWorkers','♙','Empleados','workers'],['tabDay','◷','Día','day'],['tabWeek','▦','Semana','week'],['tabMonth','▤','Informes','month']];
  let booted=false;
  function boot(){
    const app=$('appView'),tabs=app?.querySelector('.tabs');
    if(!app||!tabs)return false;
    // Create any missing nav buttons instead of silently waiting for them.
    for(const [id,icon,label] of ORDER){
      let button=$(id);
      if(!button){button=document.createElement('button');button.type='button';button.id=id;}
      button.hidden=false;button.removeAttribute('hidden');button.style.display='';
      button.innerHTML=`<span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span>`;
      button.setAttribute('aria-label',label);
      tabs.appendChild(button);
    }
    tabs.style.setProperty('display','grid','important');
    tabs.style.setProperty('grid-template-columns','repeat(5,minmax(0,1fr))','important');
    tabs.querySelectorAll('button').forEach(button=>{
      if(!ORDER.some(([id])=>id===button.id))button.remove();
      else {button.hidden=false;button.style.setProperty('display','flex','important');button.style.setProperty('visibility','visible','important');}
    });
    let staff=$('workersPanel');
    if(!staff){staff=document.createElement('section');staff.id='workersPanel';staff.hidden=true;staff.innerHTML='<div class="card"><h2 class="section-title">Empleados</h2><div id="staffMount"></div></div>';app.appendChild(staff);}
    const workers=$('workers'),add=$('addWorker'),mount=$('staffMount')||staff.querySelector('.card');
    if(mount&&workers&&workers.parentElement!==mount)mount.appendChild(workers);
    if(mount&&add&&add.parentElement!==mount)mount.appendChild(add);
    const original=window.showTab;
    function navigate(which){
      if(typeof original==='function'){
        try{original(which);}catch(error){console.error('Navegación:',error);}
      }
      const home=$('homeDashboard');if(home)home.hidden=which!=='home';
      staff.hidden=which!=='workers';
      const activeView={day:'dayView',week:'weekView',month:'monthView'}[which];
      for(const id of ['dayView','weekView','monthView']){const view=$(id);if(view)view.hidden=!!activeView&&id!==activeView||!activeView;}
      for(const [id,,,key] of ORDER)$(id)?.classList.toggle('on',key===which);
      if(which==='workers')foldWorkers();
    }
    window.showTab=navigate;
    if(!tabs.dataset.navRepair){
      tabs.dataset.navRepair='true';
      tabs.addEventListener('click',event=>{
        const button=event.target.closest('button');
        const entry=ORDER.find(([id])=>id===button?.id);
        if(!entry)return;
        event.preventDefault();event.stopImmediatePropagation();navigate(entry[3]);
      },true);
    }
    function foldWorkers(){
      const list=$('workers');if(!list)return;
      Array.from(list.querySelectorAll(':scope > .worker')).forEach((worker,index)=>{
        if(worker.parentElement?.classList?.contains('worker-fold'))return;
        const name=worker.querySelector('[data-worker-name]')?.value?.trim()||`Empleado ${index+1}`;
        const details=document.createElement('details');details.className='worker-fold';
        const summary=document.createElement('summary');summary.textContent=name;
        details.appendChild(summary);worker.before(details);details.appendChild(worker);
      });
    }
    foldWorkers();
    if(!app.dataset.foldObserver){
      app.dataset.foldObserver='true';
      const observer=new MutationObserver(foldWorkers);
      if(workers)observer.observe(workers,{childList:true});
      document.addEventListener('input',event=>{
        if(!event.target?.matches?.('[data-worker-name]'))return;
        const summary=event.target.closest('.worker-fold')?.querySelector(':scope > summary');
        if(summary)summary.textContent=event.target.value.trim()||'Empleado';
      });
    }
    // Keep the five navigation entries ordered even if another script inserts them later.
    if(!booted){booted=true;setInterval(()=>{
      const current=$('appView')?.querySelector('.tabs');if(!current)return;
      for(const [id] of ORDER){const button=$(id);if(button&&button.parentElement===current)current.appendChild(button);}
    },1500);}
    return true;
  }
  let attempts=0;const poll=setInterval(()=>{if(boot()||++attempts>200)clearInterval(poll);},100);
  const base=document.createElement('script');base.src=BASE;base.async=true;
  base.onerror=()=>console.error('Dashboard base no disponible; la navegación se reparó localmente.');
  document.head.appendChild(base);
})();
