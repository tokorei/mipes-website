(() => {
  'use strict';
  const main = document.getElementById('main');
  const cn = () => document.documentElement.lang === 'zh-Hans';
  const t = (en, zh) => cn() ? zh : en;
  const tr = pair => pair[cn() ? 1 : 0];
  const pictures = {988:'connected-exercise',703:'arts/system-overview',371:'arts/tracked-mobility',381:'arts/posture-response'};
  const photo = id => id===638 ? 'assets/catalogue/mine.png' : 'assets/' + (pictures[id] || 'catalogue/' + id) + '.webp';
  const routes = {
    field:['Explore the battlespace','探索演训场景'],all:['Systems & equipment','系统与装备'],
    technology:['Technology','技术'],resources:['Resources','资料中心'],
    prepare:['Preparation & practice','准备与练习'],compare:['Compare X03 and X04','对比 X03 和 X04']
  };
  const names = key => tr(routes[key] || detailNames[key] || items[key][3]);
  const ico = name => {
    const icons = {
      plus:'<path d="M5 12h14M12 5v14"/>',
      minus:'<path d="M5 12h14"/>',
      back:'<path d="m14 6-6 6 6 6"/>',
      pause:'<path stroke-width="3" d="M8 5v14M16 5v14"/>',
      play:'<path d="m7 4 12 8-12 8Z"/>',
      grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
      field:'<path d="M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6"/><circle cx="12" cy="12" r="3"/>',
      arts:'<circle cx="12" cy="10" r="7"/><circle cx="12" cy="10" r="2"/><path d="M7 21h10m-5-4v4"/>',
      prep:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M2 13h20m-14-2v4m8-4v4"/>',
      page:'<path d="M5 2h9l5 5v15H5zM13 2v6h6M9 12h6m-6 4h6"/>'
    };
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true">'+icons[name]+'</svg>';
  };
  const link = (key, label=names(key), cls='') => '<a class="'+cls+'" href="#'+key+'">'+label+'</a>';
  const row = key => link(key,'<span>'+names(key)+'</span>'+ico('plus'),'entry');
  const section = (key, label, symbol, active) => link(key,ico(symbol)+label,active?'selected':'');
  const sceneNav = active => '<nav class="scenes" aria-label="'+t('Training environments','演训环境')+'">'+
    section('field',t('Field exercise','现场演训'),'field',active==='field')+
    section('arts',t('ARTS range','ARTS 靶场'),'arts',active==='arts')+
    section('prepare',names('prepare'),'prep',active==='prepare')+'</nav>';
  const locationNote = {
    helmet:['On the helmet','安装于头盔','Sensors on the helmet register simulated hits to the head. Together with the vest, they form the soldier’s wearable detection system.','头盔传感器记录头部的模拟命中，并与背心共同组成单兵穿戴式感应系统。'],
    vest:['On the torso','穿戴于躯干','The vest carries sensors across the torso. With the helmet, it registers simulated hits across five body zones. Instructors can review each event alongside posture and movement.','背心上的传感器分布于躯干区域，配合头盔可记录五个身体区域的模拟命中。教官可结合姿态与动作进行复盘。'],
    module:['On the training weapon','安装于训练武器','The module connects the training weapon to the exercise. The marker shows an approximate position, which varies by configuration.','模拟模块将训练武器接入演训系统。标记显示大致安装区域，具体位置取决于装备配置。']
  };
  // Camera and marker positions are in the 1600 × 881 reference frame of the field image.
  const detailNames = {
    aerials:['Antennas','通信天线'],terminal:['Training terminal','训练终端'],receiver:['Laser receiver','激光接收器'],
    view:['3D view','3D 视图'],teams:['Team data','队伍数据'],status:['Vehicle status','车辆状态'],map:['Exercise map','演训地图'],
    grenade:['Training grenade','模拟手榴弹'],mine:['Mine simulator','模拟地雷'],zone:['Area effect','区域效果']
  };
  Object.assign(locationNote,{
    aerials:['Above the turret','炮塔上方','The antennas link the vehicle to exercise control. Instructors can follow the crew alongside teams on foot.','通信天线将车辆接入演训控制系统，教官可同时了解车组与徒步分队的活动。'],
    terminal:['On the turret roof','炮塔顶部','A training terminal lets tank and infantry fighting vehicle crews take part in the same exercise as teams on foot.','通过车载训练终端，坦克和步兵战车的车组可与徒步分队参加同一场演训。'],
    receiver:['On the turret','炮塔上','The laser and data receiver registers simulated engagements. Instructors can review the event alongside the vehicle’s movement.','激光与数据接收器记录模拟交战事件。教官可结合车辆的移动轨迹进行复盘。'],
    view:['Main display','主视图','Instructors can follow team positions in the scene and revisit a recorded moment in the 3D replay.','教官可在场景中查看各队位置，并通过 3D 回放复盘已记录的时刻。'],
    teams:['Upper status panel','右上方状态栏','Participant data puts individual movement and posture in the context of the team’s activity.','教官可结合全队的行动，查看各参训人员的移动与姿态数据。'],
    status:['Vehicle panel','右侧车辆栏','Vehicle activity appears alongside the participant record, so instructors can review both sides of a joint exercise.','教官可以对照车辆和人员的演训记录，复盘车组与徒步分队的协同行动。'],
    map:['Map inset','右下角地图','The map gives instructors a wider view of the exercise area. The shaded region illustrates a simulated event.','地图展示演训区域的全貌，着色区域表示一次模拟事件。'],
    grenade:['Training prop','训练器材','A training grenade represents a simulated event. Instructors can replay the moment with the team and discuss its response.','模拟手榴弹用于演示演训事件。教官可与队员回看这一时刻，讨论团队的应对表现。'],
    mine:['Terrain simulator','地面模拟器材','The training device represents a simulated mine event. It gives the team a specific moment to revisit during review.','训练器材用于模拟地雷事件，便于各队在复盘时回看并讨论当时的表现。'],
    zone:['Virtual exercise area','虚拟演训区域','A virtual zone represents a simulated area effect. Instructors can compare the teams’ movements before and after the event.','虚拟区域表示演训中的模拟区域效果。教官可以对比事件发生前后各队的行动。']
  });
  const inspections = {
    soldier:{
      parts:['helmet','vest','module'],
      intro:['Select a marker to inspect the equipment and its placement.','点击标记，查看装备及其安装位置。'],
      next:'replay',action:['See the instructor’s view','查看教官复盘视角'],
      note:['Illustrative placement · 2026 catalogue, pp. 6–7','安装位置示意 · 2026 年画册，第 6–7 页'],
      views:[
        {points:[[214,273],[216,393],[110,441]],center:[209,368],bounds:[72,233,302,519]},
        {points:[[764,276],[702,395],[852,339]],center:[753,364],bounds:[619,248,250,367]}
      ]
    },
    vehicles:{
      parts:['aerials','terminal','receiver'],
      intro:['Explore the training equipment that connects a vehicle to the exercise. Mounting positions vary by vehicle.','查看接入演训系统的车载训练装备。实际安装位置因车型而异。'],
      next:'control',action:['See exercise control','查看演训控制'],
      note:['Illustrative placement · 2026 catalogue, pp. 6–7','安装位置示意 · 2026 年画册，第 6–7 页'],
      views:[
        {points:[[1017,93],[1018,150],[1128,177]],center:[1092,193],bounds:[921,120,369,191],frame:[706,329,390,327]},
        {points:[[688,98],[673,152],[613,179]],center:[644,166],bounds:[535,130,207,122],frame:[555,280,310,271]}
      ]
    },
    control:{
      parts:['view','teams','status','map'],
      intro:['Explore the instructor’s tablet. Select a display area to see what the instructor can follow during an exercise.','点击教官平板电脑上的不同区域，了解教官如何掌握演训动态。'],
      next:'replay',action:['Explore 3D replay','查看 3D 回放'],
      note:['Illustrative display · 2026 catalogue, pp. 4, 8','界面示意 · 2026 年画册，第 4、8 页'],
      views:[{points:[[1058,575],[1305,480],[1318,577],[1355,693]],center:[1168,587],bounds:[842,383,650,439],frame:[1110,550,575,433]}]
    },
    ordnance:{
      parts:['grenade','mine','zone'],
      intro:['Explore two training props and a virtual zone. Each represents an event the team can review.','选择训练器材或虚拟效果，了解模拟事件如何记录到演训中。'],
      next:'effects',action:['Explore simulated effects','查看模拟环境效果'],
      note:['Illustrative training props and effects · Catalogue, pp. 6–7','训练器材与效果示意 · 画册，第 6–7 页'],
      views:[{points:[[427,525],[546,593],[403,679]],center:[482,585],bounds:[363,476,232,154],frame:[634,365,330,336]}]
    }
  };
  const subjects=Object.keys(inspections);
  const parents=Object.fromEntries(subjects.flatMap(subject=>inspections[subject].parts.map(key=>[key,subject])));
  const subjectOf=key=>Object.hasOwn(parents,key)?parents[key]:key;
  const isScene=key=>key==='field'||Object.hasOwn(inspections,subjectOf(key));
  const tabName = key => isScene(key) ? 'field' : ['technology','resources'].includes(key) ? key : 'all';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, current, observer;
  const chosen = () => {
    const key=location.hash.slice(1);
    return Object.hasOwn(items,key)||Object.hasOwn(routes,key)||Object.hasOwn(parents,key) ? key : 'field';
  };
  // Keep the particular soldier or vehicle when following deep links and browser history.
  function viewIndex(subject){
    return inspections[subject].views[history.state?.view] ? history.state.view : 0;
  }
  function reference(subject,key){
    let source,variant=key;
    if(subject==='soldier')source=photo(items[key][1]);
    if(subject==='vehicles'){source='assets/catalogue/vehicle-kit.png';variant='vehicle-kit '+key}
    if(subject==='control'){source='assets/catalogue/battlespace.webp';variant='screen-ref '+key}
    if(subject==='ordnance'){
      if(key==='zone')return '<div class="part-reference zone-ref" aria-hidden="true"><i></i></div>';
      source=photo(key==='grenade'?637:638);
    }
    return '<div class="part-reference '+variant+'"><img src="'+source+'" alt="'+t('Catalogue reference for ','画册参考图 · ')+names(key)+'"></div>';
  }
  function playState() {
    const control=main.querySelector('.motion-toggle');
    if(!control) return;
    const desc=paused?t('Play scene motion','播放动态效果'):t('Pause scene motion','暂停动态效果');
    control.setAttribute('aria-label',desc);
    control.title=desc;
    control.innerHTML=ico(paused?'play':'pause');
    main.querySelector('.theatre').classList.toggle('still', paused);
  }
  function stage() {
    main.innerHTML=`
    <section class="theatre" aria-label="${t('Explore the field exercise','探索现场演训')}">
      <div class="viewport">
        <div class="world">
          <img class="terrain" alt="${t('Soldiers training alongside armoured vehicles, with an exercise control tablet in the foreground','单兵与装甲车辆协同演训，前景为演训控制平板电脑')}" src="assets/catalogue/battlespace.webp" width="2400" height="1322" fetchpriority="high">
          <div class="haze"></div><div class="dust"></div>
          <div class="training-props" aria-hidden="true">
            <span class="prop grenade"><img src="${photo(637)}" alt=""></span>
            <span class="prop mine"><img src="${photo(638)}" alt=""></span>
            <span class="prop zone"><i></i></span>
          </div>
        </div>
        <div class="grade"></div>
        <div class="hitboxes"></div>
        <svg class="leaders" aria-hidden="true"></svg>
        <div class="markers"></div>
        <div class="field-top"><div></div><button class="motion-toggle" type="button"></button></div>
      </div>
      <div class="narrative"></div>
      <div class="scene-bar">${sceneNav('field')}${link('all',ico('grid')+t('Browse all equipment','浏览全部装备'),'index-link')}</div>
    </section>`;
    main.querySelector('.motion-toggle').onclick=()=>{paused=!paused;playState()};
    playState();
    observer=new ResizeObserver(()=>compose(false));
    const viewport=main.querySelector('.viewport');
    observer.observe(viewport);
    document.fonts.ready.then(()=>{if(viewport.isConnected)compose(false)});
  }
  function partPanel(key) {
    const subject=subjectOf(key), config=inspections[subject], text=locationNote[key];
    return `<aside class="details-panel">
      <div class="eyeline">${tr(families[0])}</div>
      <h1>${names(subject)}</h1>
      <p class="lead">${tr(config.intro)}</p>
      <div class="part-list">${config.parts.map((k,i)=>`
        <div data-part="${k}" class="part ${key===k?'chosen':''}">
        <a href="#${key===k?subject:k}" aria-expanded="${key===k}"><span class="num">0${i+1}</span><span>${names(k)}</span>${ico(key===k?'minus':'plus')}</a>
        ${key===k?`<div class="part-body">
          ${reference(subject,k)}
          <div><strong>${t(text[0],text[1])}</strong><p>${t(text[2],text[3])}</p></div>
        </div>`:''}</div>`).join('')}</div>
      ${link(config.next,tr(config.action),'cta-secondary')}
      <small>${tr(config.note)}</small>
    </aside>`;
  }
  function sceneCopy() {
    const zoom=current!=='field', theatre=main.querySelector('.theatre');
    theatre.classList.toggle('zoomed',zoom);
    theatre.dataset.subject=subjectOf(current);
    theatre.querySelector('.field-top>div').innerHTML=zoom?link('field',ico('back')+t('Back to exercise','返回演训全景'),'scene-return'):'';
    theatre.querySelector('.narrative').innerHTML=zoom ? partPanel(current) :
      `<div class="scene-caption">
        <div class="eyeline">${tr(families[0])}</div>
        <h1>${t('Explore the battlespace','探索演训场景')}</h1>
        <p>${t('Select a soldier, vehicle, control tablet or simulated ordnance.','选择单兵、车辆、演训控制平板或模拟弹药，查看详情。')}</p>
        <div class="mini-list">${subjects.map((k,i)=>link(k,'<span>0'+(i+1)+'</span>'+names(k)+ico('plus'))).join('')}</div>
      </div>`;
  }
  function compose(animate) {
    const viewport=main.querySelector('.viewport');
    if(!viewport) return;
    const W=viewport.clientWidth, H=viewport.clientHeight;
    const zoom=current!=='field', compact=matchMedia('(max-width: 860px)').matches;
    const host=viewport.closest('.theatre'), world=viewport.querySelector('.world');
    const subject=subjectOf(current), inspection=inspections[subject];
    const activeView=zoom?viewIndex(subject):0;
    const target=inspection?.views[activeView];
    const inspecting=Object.hasOwn(parents,current);
    const cover=Math.max(W/1600,H/881);
    let s=cover, x=(W-s*1600)*.38, y=(H-s*881)*.37;
    if(!zoom) {
      x=Math.max(W-1600*s,Math.min(0,W*.467-742*s));
      x=Math.max(x, W*.095-204*s);
      x=Math.min(0,x);
      y=Math.max(H-881*s,Math.min(0,H*.386-343*s));
      if(!compact){
        const captionTop=host.querySelector('.scene-caption').offsetTop;
        y=Math.max(H-881*s,Math.min(y,captionTop-33-544*s));
      }
    } else if(subject==='soldier'){
      const extra=inspecting?1.08:1;
      s=Math.max(cover,Math.min(W/(compact?438:638),H/(compact?335:418))*extra);
      x=Math.min(0,Math.max(W-1600*s,W*(compact?.454:.304)-target.center[0]*s));
      if(activeView===1 && W>620) x=Math.min(x,W*(compact?.58:.448)-36-target.points[2][0]*s);
      const aimY=compact ? Math.max(H*.54, 77+95*s) : H*.495;
      y=Math.min(0,Math.max(H-881*s,aimY-target.center[1]*s));
    } else {
      const [wideW,wideH,narrowW,narrowH]=target.frame;
      const fit=Math.min(W/(compact?narrowW:wideW),H/(compact?narrowH:wideH));
      const scale=subject==='vehicles' && compact?Math.max(.86,fit):fit;
      s=Math.max(cover*1.2,scale)*(inspecting?1.055:1);
      const tablet=subject==='control';
      const aimX=compact ? .5 : (tablet ? .246 : .272);
      x=W*aimX-target.center[0]*s;
      // A tablet against the right edge of the photo can pan under the opaque desktop panel.
      if(compact)x=Math.max(W-1600*s,x);
      x=Math.min(0,x);
      const backClearance=subject==='vehicles'?79+(target.center[1]-target.points[0][1])*s:0;
      const aimY=compact?Math.max(H*.55,backClearance):H*.51;
      y=Math.min(0,Math.max(H-881*s,aimY-target.center[1]*s));
    }
    const transform='translate3d('+x+'px,'+y+'px,0) scale('+s+')';
    const changed=world.dataset.target!==transform;
    world.dataset.target=transform;
    if(changed)world.style.transition=animate?'':'none';
    world.style.transform=transform;
    const useMotion = !(paused || reduced.matches);
    const markers=viewport.querySelector('.markers'), box=viewport.querySelector('.hitboxes'), svg=viewport.querySelector('.leaders');
    markers.replaceChildren();box.replaceChildren();svg.replaceChildren();
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    const locate=(px,py)=>[Math.round(x+px*s),Math.round(y+py*s)];
    function region(rect,key,who) {
      const a=document.createElement('a');
      const [left,top]=locate(rect[0],rect[1]);
      a.href='#'+key;
      a.className='region '+key;
      a.dataset.view=who;
      if(who===1){
        a.setAttribute('aria-label',key==='soldier'?t('Inspect the centre soldier’s equipment','查看画面中央的单兵装备'):t('Inspect the tank on the left','查看左侧坦克'));
      }else{
        a.tabIndex=-1;
        a.setAttribute('aria-hidden','true');
      }
      a.style.cssText='left:'+left+'px;top:'+top+'px;width:'+(s*rect[2])+'px;height:'+(s*rect[3])+'px';
      box.append(a);
    }
    if(!zoom){
      subjects.forEach(key=>inspections[key].views.forEach((v,i)=>region(v.bounds,key,i)));
    }
    function mark(key,xy,num,side,tagX,tagY) {
      const [px,py]=locate(...xy);
      const label=names(key), selected=current===key;
      const a=document.createElement('a');
      a.href='#'+(selected?subject:key);
      a.className='marker '+side+(selected?' hot':'');
      a.setAttribute('aria-label',label);
      if(selected)a.setAttribute('aria-current','true');
      a.style.cssText='left:'+px+'px;top:'+py+'px;--delay:'+(num*80)+'ms';
      a.innerHTML='<span class="sight"><b>'+num+'</b></span><span class="flag">'+label+'</span>';
      markers.append(a);
      const flag=a.querySelector('.flag');
      const renderText=flag.offsetWidth;
      if(renderText) {
        const dx=Math.max(10,Math.min(W-renderText-10,tagX-renderText*(side==='left'?1:0)));
        const dy=Math.max(20,Math.min(H-22,tagY));
        flag.style.left=(dx-px+22)+'px';flag.style.top=(dy-py+22)+'px';
        const end=side==='left'?dx+renderText:dx;
        const elbow=end+(side==='left'?1:-1)*Math.min(28,Math.abs(end-px)*.35);
        const line=document.createElementNS('http://www.w3.org/2000/svg','path');
        line.setAttribute('d','M '+px+' '+py+' L '+elbow+' '+dy+' H '+end);
        line.setAttribute('pathLength','1');line.style.setProperty('--delay',num*80+'ms');
        if(selected)line.classList.add('active');
        svg.append(line);
      }
    }
    if(subject==='soldier') {
      const [head,chest,gun]=target.points;
      const labelX=compact?W*.58:W*.448;
      const headY=locate(...head)[1], chestY=locate(...chest)[1], gunY=locate(...gun)[1];
      mark('helmet',head,1,'right',labelX,headY-22);
      mark('vest',chest,2,'right',labelX,chestY-22);
      if(activeView===0)mark('module',gun,3,'right',labelX,Math.min(H-32,gunY+44));
      else mark('module',gun,3,'right',labelX+6,Math.max(headY+26,Math.min(chestY-70,gunY)));
    }else if(zoom){
      const slots = {
        vehicles:[[.44,.17],[.44,.34],[.44,.59]],
        control:[[.046,.21],[.45,.28],[.45,.49],[.45,.74]],
        ordnance:[[.44,.29],[.44,.53],[.44,.78]]
      };
      inspection.parts.forEach((key,i)=>{
        const [tx,ty]=slots[subject][i];
        const pos=target.points[i];
        const left=subject==='control' && i===0;
        const tagX=compact ? W*.73 : W*tx;
        const px=locate(...pos)[0];
        mark(key,pos,i+1,left?'left':'right',left?Math.max(116,px-30):Math.max(px+30,tagX),Math.max(84,H*ty));
      });
    }else{
      const soldier=locate(217,374), vehicle=locate(1050,234), control=locate(1164,544), kit=locate(465,527);
      mark('soldier',[217,374],1,'right',soldier[0]+W*.073,soldier[1]-H*.08);
      mark('vehicles',[1050,234],2,'right',vehicle[0]+W*.055,vehicle[1]-H*.08);
      mark('control',[1164,544],3,W<810?'right':'left',control[0]+(W<810?1:-1)*W*.055,control[1]-Math.max(48,H*.07));
      mark('ordnance',[465,527],4,'right',kit[0]+W*.045,kit[1]-H*.08);
    }
    host.classList.toggle('travelling',Boolean(animate && changed && useMotion));
  }
  function heading(tag, title, intro) {
    return '<div class="chapter-heading"><div class="eyeline">'+tag+'</div><h1>'+title+'</h1><p>'+intro+'</p></div>';
  }
  function collection(prep) {
    const sets=prep?[['x03','x04'],['combo','caps'],['light','audio']]:groups;
    const labels=prep?[['Calibration tools','校准工具'],['Dry-fire practice','空枪练习'],['Lighting & targets','照明与靶标']]:families;
    const images=prep?[442,281,137]:[988,371,137];
    return (prep?sceneNav('prepare'):'')+heading(prep?tr(families[2]):t('Product catalogue','产品目录'),names(prep?'prepare':'all'),
      prep?t('Compare laser boresighters and explore equipment for individual practice.','对比激光校准器，了解个人专项训练装备。'):
      t('Explore the equipment each unit uses and see how instructors review team performance across a shared exercise.','了解各单位使用的装备，以及教官如何在同一场演训中复盘各队表现。'))+
      '<div class="family-list">'+sets.map((set,i)=>`<article><a href="#${set[0]}" class="family-image" aria-label="${names(set[0])}"><img alt="" src="${photo(images[i])}" style="object-position:${images[i]===371?'50% 77%':'50% 49%'}"></a>
      <h2>${tr(labels[i])}</h2>${set.map(row).join('')}</article>`).join('')+'</div>'+
      '<div class="shelf">'+link(prep?'compare':'field',names(prep?'compare':'field'),'cta-primary')+'<a class="cta-secondary" href="products.html">'+t('Product specifications','产品规格')+'</a></div>';
  }
  function library(){
    return heading(t('MIPES library','MIPES 资料库'),names('resources'),t('Start with the product summary, compare equipment or prepare for a conversation with our team.','获取产品概览，对比装备，或为专属产品介绍做好准备。'))+
      '<div class="resource-list">'+[
        ['products.html#brochure',t('Product summary','产品概览'),t('English and Mandarin · 2 pages','英文及简体中文 · 2 页'),t('Complete the preview form to download the summary. This test does not send or save your details.','填写预览表格后即可下载概览。本次测试不会发送或保存您的资料。'),t('Request brochure','申请产品画册')],
        ['products.html#mipes',t('Product specifications','产品规格'),t('MIPES · ARTS · '+tr(families[2]),'MIPES · ARTS · 训练配套产品'),t('Review the available systems, equipment options and selected specifications.','查看系统、装备选项及主要规格。'),t('View details','查看详情')],
        ['#compare',t('AEROSHOT X Series','AEROSHOT X 系列'),t('X03 and X04','X03 和 X04'),t('Compare the green laser models, their power options and what comes in each kit.','对比两款绿光校准器的供电方式和套装内容。'),t('Compare models','对比型号')],
        ['index.html#contact',t('Private briefing','专属产品介绍'),t('Training requirements','训练需求'),t('Outline the size of your exercise and what the instructors need to review. You can copy the request for discussion.','填写演训规模与教官复盘需求，复制内容以便讨论。'),t('Request a briefing','预约产品介绍')]
      ].map(([url,title,meta,desc,action])=>`<a class="resource" href="${url}"><div><span class="meta">${meta}</span><h2>${title}</h2></div><p>${desc}</p><span class="cta-secondary">${action}</span></a>`).join('')+'</div>';
  }
  function technology(){
    const chapters=[
      ['soldier',635,t('Capture the movement','捕捉动作'),t('Helmet and vest sensors record simulated hits. Posture and movement data give instructors context for each event.','头盔和背心传感器记录模拟命中，姿态与运动数据为教官提供事件背景。')],
      ['control',988,t('Follow the exercise','掌握演训进程'),t('Exercise control brings people, vehicles and simulated events together. Instructors can follow thousands of participants in a single exercise.','演训控制将人员、车辆与模拟事件整合到一起。教官可在同一场演训中跟踪数千名参训人员的活动。')],
      ['replay',988,t('Review the sequence','复盘事件经过'),t('A 3D reconstruction lets the team revisit a recorded moment. Compare positioning and movement just before and after the event.','通过三维重建，团队可回看已记录的时刻，比较事件前后的站位与动作。')]
    ];
    return heading(t('MIPES technology','MIPES 技术'),t('From movement to replay','从动作到回放'),t('See how an instructor can follow several units during an exercise and replay a key moment with the teams.','了解教官如何在演训中同时跟踪多个单位，并与各队一起回放关键时刻。'))+
      '<div class="family-list tech">'+chapters.map(([key,img,title,copy])=>`<article><a class="family-image" href="#${key}" aria-label="${names(key)}"><img src="${photo(img)}" alt=""></a><h2>${title}</h2><p>${copy}</p>${row(key)}</article>`).join('')+'</div><div class="shelf">'+link('network',names('network'),'cta-secondary')+link('effects',names('effects'),'cta-secondary')+'</div>';
  }
  function compare(){
    return heading('AEROSHOT · X Series',names('compare'),t('Both models use a green laser. Choose between replaceable batteries and USB-C charging.','两款均采用绿光激光，可选择更换电池或 USB-C 充电。'))+
      '<div class="family-list duo">'+['x03','x04'].map((key,i)=>`<article><a class="family-image lightbox" href="#${key}" aria-label="${names(key)}"><img src="${photo(items[key][1])}" alt=""></a>
      <h2>${i?'X04':'X03'}</h2><p>${i?t('Rechargeable battery and USB-C cable. Available in calibre-specific versions.','配有可充电电池与 USB-C 充电线，提供不同口径的版本。'):t('Replaceable batteries, six interchangeable adapters, extension rod and carrying case.','配有可更换电池、六个可换适配器、延长杆及收纳盒。')}</p>${row(key)}</article>`).join('')+'</div><div class="shelf">'+link('prepare',names('prepare'),'cta-secondary')+'</div>';
  }
  function detail(key) {
    const [family,pic,page,title,description,related,next,mode,pos]=items[key];
    const nextLabel=next==='field'?t('Explore the battlespace','探索演训场景'):next==='replay'?t('See the instructor’s view','查看教官复盘视角'):names(next);
    const nextGroup=family===1?'arts':family===2?'prepare':'field';
    return sceneNav(nextGroup)+`<article class="detail-block">
      <div class="product-photo ${mode||''}" style="--pos:${pos||'50% 50%'}"><img src="${photo(pic)}" alt="${tr(title)}"></div>
      <div class="product-text"><div class="eyeline">${tr(families[family])}</div>
      <h1>${tr(title)}</h1><p>${tr(description)}</p><div class="related">${related.map(row).join('')}</div>
      ${link(next,nextLabel,'cta-primary')}
      <div class="meta">${t('2026 catalogue · '+(/[–,]/.test(page)?'pp. ':'p. ')+page,'2026 年画册 · 第 '+page+' 页')}</div></div></article>`;
  }
  const zoomWithin=(before,after)=>isScene(before)&&before!=='field'&&subjectOf(before)===subjectOf(after);
  function render(language=false) {
    const previous=current;
    current=chosen();
    const nav=tabName(current);
    document.querySelectorAll('.site-header nav a, .mobile-menu a').forEach(a=>{
      if(a.hash==='#'+nav)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    document.title=names(current)+' | MIPES';
    document.querySelector('.footer').hidden=isScene(current);
    if(isScene(current)){
      const ongoing=main.querySelector('.theatre');
      if(!ongoing)stage();
      if(language){
        main.querySelector('.scene-bar').innerHTML=sceneNav('field')+link('all',ico('grid')+t('Browse all equipment','浏览全部装备'),'index-link');
        main.querySelector('.theatre').setAttribute('aria-label',t('Explore the field exercise','探索现场演训'));
        main.querySelector('.terrain').alt=t('Soldiers, vehicles and exercise control','单兵、车辆与演训控制');
        playState();
      }
      main.querySelector('.theatre').classList.toggle('inspecting',Boolean(ongoing && zoomWithin(previous,current)));
      sceneCopy();
      compose(!language && !!ongoing && previous!==current);
    }else{
      observer?.disconnect();
      const content=current==='all'||current==='prepare'?collection(current==='prepare'):
        current==='technology'?technology():current==='resources'?library():current==='compare'?compare():detail(current);
      main.innerHTML='<div class="chapter"><div class="bound">'+
        (nav==='all'&&current!=='all'?'<div class="back-line">'+link('all',ico('back')+names('all'))+'</div>':'')+
        content+'</div></div>';
    }
    const switchingPart=zoomWithin(previous,current);
    if((!language && switchingPart) || Object.hasOwn(parents,current)){
      const key=current===subjectOf(current)?previous:current;
      const part=main.querySelector('[data-part="'+key+'"]');
      if(part){
        if(!language)part.querySelector('a').focus({preventScroll:true});
        part.scrollIntoView({block:'nearest',behavior:paused||language||!previous?'instant':'smooth'});
      }
    }else if(!language){
      window.scrollTo({top:0,behavior:'instant'});
      if(previous)main.focus({preventScroll:true});
    }
  }
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    if(a.origin!==location.origin||a.pathname!==location.pathname)return;
    const key=a.hash.slice(1);
    if(key!==current && isScene(key) && key!=='field' && isScene(current)){
      event.preventDefault();
      const view=zoomWithin(current,key)?viewIndex(subjectOf(key)):Number(a.dataset.view||0);
      history.pushState({view},'',a.hash);
      render();
      return;
    }
    // Preserve the active catalogue route when moving focus within the page.
    if(a.hash==='#top'||a.hash==='#main'||a.hash==='#'+current){
      event.preventDefault();
      window.scrollTo({top:0,behavior:'instant'});
      (a.hash==='#top'?document.querySelector('.brand'):main).focus({preventScroll:true});
    }
  });
  window.addEventListener('mipes:languagechange',()=>render(true));
  window.addEventListener('popstate',()=>{
    if(chosen()!==current)render();
  });
  window.addEventListener('hashchange',()=>{
    if(chosen()===current)return;
    if(location.hash==='#top'||location.hash==='#main')return;
    render();
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&isScene(current)&&current!=='field'&&!e.defaultPrevented&&!e.target.closest('.mobile-menu, .menu-button')){
      if(Object.hasOwn(parents,current)){
        history.pushState({view:viewIndex(parents[current])},'','#'+parents[current]);
        render();
      }else location.hash='field';
    }
  });
  reduced.addEventListener('change',e=>{paused=e.matches;playState()});
  render();
})();
