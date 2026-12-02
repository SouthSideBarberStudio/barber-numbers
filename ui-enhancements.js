
// CORRECCIÓN DE ARRANQUE Y MUTACIONES — parche aplicado sobre ui-enhancements.js
(() => {
  const CSS_FIX = `
  main{padding-bottom:calc(96px + env(safe-area-inset-bottom))!important}
  .tabs{position:fixed!important;z-index:20!important;left:50%!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;transform:translateX(-50%)!important;width:min(820px,calc(100% - 24px))!important;margin:0!important;padding:7px!important;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:4px!important;background:rgba(7,15,25,.94)!important;border:1px solid #2a3a4d!important;border-radius:18px!important;backdrop-filter:blur(20px)!important}
  .tabs button{padding:7px 3px!important;font-size:10px!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:3px!important}.tabs button.on{background:transparent!important;color:#66b2ff!important}.tabs button:not(.on){color:#9aacc0!important}
  .worker-fold{margin:8px 0;border:1px solid #29415a;border-radius:13px;background:rgba(8,23,37,.74);overflow:hidden}.worker-fold>summary{list-style:none;cursor:pointer;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;font-weight:750}.worker-fold>summary::-webkit-details-marker{display:none}.worker-fold>summary:after{content:'＋';color:#72b7ff;font-size:18px}.worker-fold[open]>summary:after{content:'−'}.worker-fold .worker{margin:0!important;border:0!important;border-radius:0!important}.worker-fold[open] .worker{border-top:1px solid #29415a!important}
  .product-section{margin-top:14px;padding:14px;border:1px solid #2b435b;border-radius:15px;background:rgba(8,23,37,.78)}.product-section details+details{margin-top:12px}.product-section summary{cursor:pointer;font-weight:750;list-style:none;display:flex;align-items:center;justify-content:space-between}.product-section summary::-webkit-details-marker{display:none}.product-section summary:after{content:'＋';color:#72b7ff;font-size:18px}.product-section details[open]>summary:after{content:'−'}
  .product-form{display:grid;gap:10px;margin-top:13px}.product-form label{display:grid;gap:5px;font-size:12px}.product-form input,.product-form select,.product-catalog-form input{width:100%;min-height:42px;padding:9px 11px;border:1px solid #35516c;border-radius:10px;background:#0b1a2b;color:#f3f7fc;font:inherit}.product-form button,.product-catalog-form button,.product-row button{min-height:40px;border:1px solid #35516c;border-radius:10px;padding:8px 12px;background:#1688f8;color:white;font:inherit;font-weight:700;cursor:pointer}
  .product-catalog-form{display:flex;gap:8px;margin:12px 0}.product-catalog-form input{flex:1;min-width:0}.product-catalog-form button{white-space:nowrap}.product-list{display:grid;gap:8px;margin-top:12px}.product-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid #263d53;border-radius:11px;background:#0b1a2b;font-size:12px}.product-row-main{min-width:0}.product-row-main strong,.product-row-main small{display:block;overflow-wrap:anywhere}.product-row-main small{margin-top:3px;color:#9aacc0}.product-row button{min-height:34px;background:transparent;color:#ff858a;border-color:#653a46;padding:5px 9px}.product-message{min-height:17px;font-size:12px;color:#9aacc0}.product-message.error{color:#ff858a}.product-total{font-weight:750;color:#32d583;margin:12px 0 3px}.product-tip{color:#9aacc0;font-size:11px;margin:8px 0 0}
  @media(min-width:700px){.product-form{grid-template-columns:repeat(2,minmax(0,1fr))}.product-form button{grid-column:1/-1}}
  `;
  const style=document.createElement('style');style.textContent=CSS_FIX;document.head.appendChild(style);
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function init(){
    const app=$('appView');if(!app)return false;

    const tabs=app.querySelector('.tabs');
    if(!tabs)return false;

    let home=$('homeDashboard');
    let staff=$('workersPanel');

    if(!staff){
      staff=document.createElement('section');
      staff.id='workersPanel';
      staff.hidden=true;
      staff.innerHTML='<div class="card"><h2 class="section-title">Empleados</h2><p class="muted">Gestiona el equipo y las ventas de productos.</p><div id="staffMount"></div></div>';
      app.appendChild(staff);
    }

    const mount=$('staffMount')||(staff.querySelector('.card')&&staff.querySelector('.card').querySelector(':scope > div'));
    if(!mount)return false;

    const workers=$('workers'),add=$('addWorker');
    if(workers&&workers.parentElement!==mount)mount.appendChild(workers);
    if(add&&add.parentElement!==mount)mount.appendChild(add);

    // Convertir empleados a detalles SOLO una vez. No observar ni reescribir el DOM repetidamente.
    function foldWorkers(){
      const list=$('workers');if(!list)return;
      const cards=Array.from(list.querySelectorAll(':scope > .worker'));
      cards.forEach((worker,index)=>{
        if(worker.parentElement?.classList?.contains('worker-fold'))return;
        const input=worker.querySelector('[data-worker-name]');
        const name=input?.value?.trim()||`Empleado ${index+1}`;
        const details=document.createElement('details');
        details.className='worker-fold';
        details.innerHTML=`<summary>${esc(name)}</summary>`;
        worker.before(details);
        details.appendChild(worker);
      });
    }

    const tabDefs=[['tabHome','⌂','Inicio'],['tabWorkers','♙','Empleados'],['tabDay','◷','Día'],['tabWeek','▦','Semana'],['tabMonth','▤','Informes']];
    for(const [id,icon,label] of tabDefs){
      let button=$(id);
      if(!button){button=document.createElement('button');button.type='button';button.id=id;tabs.appendChild(button)}
      button.innerHTML=`<span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span>`;
      button.setAttribute('aria-label',label);
    }

    const map={tabHome:'home',tabWorkers:'workers',tabDay:'day',tabWeek:'week',tabMonth:'month'};
    const originalShowTab=typeof window.showTab==='function'?window.showTab:null;
    function show(which){
      if(home)home.hidden=which!=='home';
      staff.hidden=which!=='workers';
      for(const id of ['dayView','weekView','monthView']){
        const view=$(id);if(view)view.hidden=!['day','week','month'].includes(which)||id!==({day:'dayView',week:'weekView',month:'monthView'}[which]);
      }
      for(const [id,key] of Object.entries(map))$(id)?.classList.toggle('on',key===which);
      if(['day','week','month'].includes(which)&&typeof originalShowTab==='function')originalShowTab(which);
      if(which==='workers')foldWorkers();
    }
    window.showTab=show;

    // Delegación de eventos: evita añadir muchos listeners repetidos.
    tabs.addEventListener('click',e=>{
      const button=e.target.closest('button');if(!button||!map[button.id])return;
      e.preventDefault();show(map[button.id]);
    });

    document.addEventListener('input',e=>{
      if(e.target?.matches?.('[data-worker-name]')){
        const details=e.target.closest('.worker-fold');
        if(details){const summary=details.querySelector(':scope > summary');if(summary)summary.textContent=e.target.value.trim()||'Empleado'}
      }
    });

    // Plegar una sola vez al entrar y después de añadir un empleado.
    let workerTimer=0;
    document.addEventListener('click',e=>{
      if(e.target?.closest?.('#addWorker')){
        clearTimeout(workerTimer);workerTimer=setTimeout(foldWorkers,150);
      }
    });

    if(!home){
      home=document.createElement('section');home.id='homeDashboard';home.hidden=true;app.insertBefore(home,app.firstChild);
    }

    show('home');
    foldWorkers();
    return true;
  }

  let attempts=0;
  const timer=setInterval(()=>{
    if(init()||++attempts>200)clearInterval(timer);
  },50);
})();
