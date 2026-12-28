(() => {
  const $ = id => document.getElementById(id);
  const stops = [
    ['Playground','A day at','SchoolTwin','Fly across the playground at Saraswati Heights and explore a simulated school day in Delhi.', 'Fly to class'],
    ['Classroom','At the','student’s desk','The first of six periods starts at 8:45. In the replay, switch from grades to mood to see how students are doing.', 'Fly into the corridor'],
    ['Corridor','Between','the bells','The bell rings and the corridors fill. Explore 69 campus zones and check headcounts at monitored locations.', 'Fly to the office'],
    ['Principal’s desk','From the','principal’s desk','A late bus or an absent teacher can change a day. Replay the 151-day term and compare attendance, mood and costs.', 'Open dashboard']
  ];
  const arrow = '<svg aria-hidden="true" width="24" height="20" viewBox="0 0 24 20"><path d="M2 10Q11 9 21 10M14 3L22 10 14 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const tour = document.createElement('div');
  tour.id='schoolTour';
  tour.innerHTML = `<div class="grain"></div>
    <header><button id="tourStart">${schoolPaper.logo}SchoolTwin</button>
    <div class="tour-actions"><button id="enterCampus">Open dashboard ${arrow}</button>
    <button id="sceneOnly" aria-pressed="false" aria-label="Hide text" title="Hide text">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>
      </svg>
    </button></div></header>
    <section>
      <div id="picture">
        <div id="airspace" role="img" aria-label="Drag the paper plane to fly through the school"></div>
        <svg id="wind" viewBox="0 0 240 110" aria-hidden="true"><path d="M5 103C62 97 133 4 161 43S79 81 122 33Q144 7 228 13" fill="none" stroke="#38568c" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 10"/></svg>
      </div>
      <div class="page-text">
        <div id="chapterName"></div>
        <div aria-live="polite" aria-atomic="true"><h1 id="pageTitle"></h1><p id="pageIntro"></p></div>
        <div class="flightButtons"><button id="flyBack" aria-label="Fly back">${arrow}</button><button id="advance"></button></div>
        <div id="pilotHint">Drag the plane or scroll to fly</div>
      </div>
    </section>
    ` ;
  document.body.appendChild(tour);
  const app = $('app');
  const home = $('brandBtn');
  home.querySelector('.brand-logo').innerHTML = schoolPaper.logo;
  home.insertAdjacentHTML('beforebegin','<button id="revisit" title="Return to school tour" aria-label="Return to school tour">'+schoolPaper.logo+'SchoolTwin</button>');
  home.hidden = true;
  const menu = document.createElement('details');
  menu.id = 'deskTools';
  menu.innerHTML = '<summary>Options</summary><div></div>';
  for (const id of ['runSel','viewSeg','btnReplayBaseline','btnMotionToggle','btnThemeToggle','btnCrtToggle','stepRail']) menu.lastChild.append($(id));
  $('top').append(menu);
  document.addEventListener('click',e=>{ if (!menu.contains(e.target)) menu.open=false; });
  const host=$('airspace');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(v,min=0,max=3)=>Math.min(max,Math.max(min,v));
  let sceneOnly=false,framing=1,lookX=0,lookY=0,pointerX=0,pointerY=0;
  function toggleText(){
    sceneOnly=!sceneOnly;
    tour.classList.toggle('scene-only',sceneOnly);
    const toggle=$('sceneOnly');
    toggle.setAttribute('aria-pressed',String(sceneOnly));
    toggle.title=toggle.ariaLabel=sceneOnly?'Show text':'Hide text';
    toggle.querySelector('path').setAttribute('d',sceneOnly?
      'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5':'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5');
    repaint();
  }
  $('sceneOnly').onclick=toggleText;
  host.addEventListener('pointermove',e=>{
    if(drag || reduced.matches || e.pointerType!=='mouse')return;
    pointerX=e.clientX/innerWidth*2-1;
    pointerY=e.clientY/innerHeight*2-1;
    repaint();
  });
  host.addEventListener('pointerleave',()=>{pointerX=pointerY=0;repaint();});
  let flight,frame=0,lastFrame=0,position=0,target=0,shown=-1,transition,drag,steer=0;
  function label(i){
    if(shown===i)return;
    shown=i;
    const [name,first,second,copy,action]=stops[i];
    tour.dataset.stop=i;
    $('chapterName').textContent=name;
    $('pageTitle').innerHTML=first+'<br><strong>'+second+'<i class="wax" aria-hidden="true"></i></strong>';
    $('pageIntro').textContent=copy;
    $('advance').innerHTML=action+arrow;
    $('flyBack').hidden=i===0;
    $('pilotHint').textContent=i===3?'Scroll up to fly back':'Drag the plane or scroll to fly';
    if(!reduced.matches)tour.querySelector('.page-text').animate([
      {opacity:.12,transform:'translateY(10px)'},{opacity:1,transform:'none'}
    ],{duration:340});
    if(!flight && host.classList.contains("illustrated"))host.innerHTML=schoolPaper.draw(i);
  }
  function repaint(){
    if(!frame && !tour.hidden)frame=requestAnimationFrame(update);
  }
  function update(now){
    frame=0;
    if(tour.hidden)return;
    if(!transition && !drag && flight && !reduced.matches && now-lastFrame<30 && position<3){
      repaint();return;
    }
    if(transition){
      const u=clamp((now-transition.time)/transition.duration,0,1);
      position=transition.start+(target-transition.start)*u*u*(3-2*u);
      if(u>=1)transition=null;
    }
    if(!drag)steer*=.80;
    const stop=Math.round(position);
    if(stop!==shown && Math.abs(position-stop)<.38)label(stop);
    const distance=Math.abs(position-stop);
    const framingGoal=sceneOnly?0:1-clamp(distance*6,0,1);
    const ease=reduced.matches?1:.19;
    framing+=(framingGoal-framing)*ease;
    lookX+=(pointerX-lookX)*ease;
    lookY+=(pointerY-lookY)*ease;
    tour.classList.toggle('in-flight',distance>.033);
    if(flight){
      flight.draw(position,reduced.matches?0:now*.001,steer,framing,lookX,lookY);
      $('wind').style.opacity=clamp(1-position*11,0,1)*framing;
    }
    lastFrame=now;
    const settling=Math.abs(framing-framingGoal)+Math.abs(pointerX-lookX)+Math.abs(pointerY-lookY)>.002;
    if(transition || settling || (!reduced.matches && flight && position<3 && !drag))repaint();
  }
  function fly(i){
    target=clamp(i);
    const distance=Math.abs(target-position);
    if(reduced.matches || distance<.003 || host.classList.contains("illustrated")){
      position=target;transition=null;label(target);
    }else{
      transition={time:performance.now(),duration:Math.max(390,2550*distance),start:position};
    }
    repaint();
  }
  function route(){
    const campus=location.hash==='#dashboard';
    tour.hidden=campus;
    app.inert=!campus;
    if(campus){window.dispatchEvent(new Event('resize'));return;}
    target=position=0;transition=drag=null;label(0);
    flight?.resize();repaint();
  }
  function enter(){location.hash='dashboard';}
  function forward(){
    if(drag)return;
    if(transition && target!==shown)return;
    if(target===3)enter();else fly(target+1);
  }
  $('advance').onclick=forward;
  $('flyBack').onclick=()=>fly(target-1);
  $('tourStart').onclick=()=>fly(0);
  $('enterCampus').onclick=enter;
  $('revisit').onclick=()=>{location.hash='tour';};
  window.addEventListener('hashchange',route);
  window.addEventListener('keydown',e=>{
    if(tour.hidden || e.metaKey || e.altKey || e.ctrlKey)return;
    e.stopImmediatePropagation();
    if(e.key==='Escape')sceneOnly?toggleText():enter();
    if(e.repeat)return;
    if(['ArrowRight','ArrowDown','PageDown'].includes(e.key)){e.preventDefault();forward();}
    if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();fly(target-1);}
  },true);
  let wheel=0,lastWheel=0;
  tour.addEventListener('wheel',e=>{
    if(e.ctrlKey || drag || !e.deltaY)return;
    if(tour.scrollHeight>tour.clientHeight+2 && (e.deltaY>0?tour.scrollTop+tour.clientHeight<tour.scrollHeight-2:tour.scrollTop>0))return;
    e.preventDefault();
    const now=performance.now();
    if(now-lastWheel>220)wheel=0;
    lastWheel=now;
    if(transition)return;
    wheel+=e.deltaY*(e.deltaMode?32:1);
    if(Math.abs(wheel)>=38){fly(target+Math.sign(wheel));wheel=0;}
  },{passive:false});
  host.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return;
    pointerX=pointerY=0;
    host.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:position,travel:0};
    transition=null;
  });
  host.addEventListener('pointermove',e=>{
    if(!drag || e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=drag.y-e.clientY;
    const span=Math.max(150,Math.min(host.clientWidth,host.clientHeight)*.61);
    if(!drag.axis && Math.hypot(dx,dy)>5)drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
    drag.travel=(drag.axis==='x'?dx:dy)/span;
    steer=clamp(dx/span,-1,1);
    position=clamp(drag.start+drag.travel);
    repaint();
  });
  host.addEventListener('pointercancel',()=>{drag=null;fly(shown);});
  host.addEventListener('lostpointercapture',()=>{
    if(!drag)return;
    const {travel,start}=drag;
    drag=null;
    if(Math.abs(travel)<.025)fly(start===3?2:Math.ceil(start+.001));
    else fly(Math.round(position+Math.sign(travel)*.34));
  });
  new ResizeObserver(()=>{flight?.resize();repaint();}).observe(host);
  reduced.addEventListener('change',()=>fly(target));
  route();
  Promise.all([import('./campus.js'),document.fonts.load('24px Title'),document.fonts.load('24px Scrawl')])
    .then(([module])=>{
      flight=module.createFlight(host);
      host.removeAttribute('aria-busy');
      tour.classList.add('has-flight');
      flight.resize();repaint();
    }).catch(error=>{
      host.classList.add('illustrated');
      host.innerHTML=schoolPaper.draw(shown<0?0:shown);
      console.warn('Using paper illustrations because 3D is unavailable.',error);
    });
})();
