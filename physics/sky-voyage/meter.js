// One impulse represents 3,600,000 / N joules. Integrate only visible playback time.
function meterLink(N=3000,compact=false){
  return `<button class="meter-link ${compact?'meter-mini':''}" onclick="openMeter(${N})">
    <svg width="27" height="30" viewBox="0 0 27 30" aria-hidden="true"><rect x="1" y="1" width="25" height="28" rx="5" fill="#f2fcff" stroke="#287199" stroke-width="2"/><rect x="5" y="6" width="17" height="9" rx="2" fill="#a2e8cf"/><path d="M7 11h3l2-3 3 5 2-2h3M14 21h7" fill="none" stroke="#245378" stroke-width="1.7"/><circle cx="8" cy="21" r="3.3" fill="#ff573d"/></svg>
    <span>电能表闪烁实验${compact?'':'<small>读懂 imp，算出 1 度电有多少焦耳</small>'}</span><span aria-hidden="true">›</span></button>`
}
function openMeter(initial=3000){
  const m=document.createElement('dialog')
  m.id='meter-lab'
  m.setAttribute('aria-labelledby','ml-title')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let N=initial, watts=1000, elapsed=0, running=!reduced, last=0, frame=0, flashes=0
  m.innerHTML=`
  <div class="ml-head"><h2 id="ml-title">电能表为什么会闪？</h2><button class="round" aria-label="关闭实验">${ic('close')}</button></div>
  <div class="ml-body">
    <section class="ml-board" aria-label="电能表模拟器">
     <svg viewBox="0 0 360 260" role="img" aria-label="电子式电能表，显示本次累计电量和红色脉冲指示灯">
      <defs>
        <linearGradient id="ml-metal" x2=".22" y2="1"><stop stop-color="#fff"/><stop offset=".75" stop-color="#dce8ed"/><stop offset="1" stop-color="#9ebbc9"/></linearGradient>
        <linearGradient id="ml-lcd" x2="0" y2="1"><stop stop-color="#99b7a9"/><stop offset=".2" stop-color="#cbe3ca"/><stop offset="1" stop-color="#bad7bf"/></linearGradient>
        <radialGradient id="ml-glow"><stop stop-color="#fff7b2"/><stop offset=".28" stop-color="#ff3b14"/><stop offset="1" stop-color="#ff3b14" stop-opacity="0"/></radialGradient>
        <pattern id="ml-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" stroke="#c6eaff" stroke-opacity=".1" fill="none"/></pattern>
      </defs>
      <rect width="360" height="260" fill="url(#ml-grid)"/>
      <g fill="none" stroke-width="8"><path stroke="#fa8354" d="M115 211v22q0 18-18 18H0"/><path stroke="#75d1ff" d="M245 211v22q0 18 18 18h97"/></g>
      <rect x="48" y="20" width="264" height="216" rx="21" fill="#071d32" opacity=".7"/>
      <rect x="50" y="13" width="260" height="217" rx="18" fill="#7e9cae"/>
      <rect x="50" y="10" width="260" height="213" rx="18" fill="url(#ml-metal)"/>
      <g fill="#193e53" font-family="system-ui,sans-serif">
       <text x="180" y="36" font-size="14" letter-spacing="2" font-weight="700" text-anchor="middle">单相电子式电能表</text>
       <rect x="72" y="47" width="216" height="67" rx="8" fill="#243e4c"/>
       <rect x="77" y="52" width="206" height="57" rx="4" fill="url(#ml-lcd)"/>
       <text x="86" y="68" font-size="12">本次用电量</text><text x="273" y="69" font-size="14" text-anchor="end">kW·h</text>
       <text id="ml-display" x="274" y="100" font-family="monospace" font-weight="bold" font-size="34" letter-spacing="2" text-anchor="end" fill="#16352d">0.000000</text>
       <path d="M80 53H230L175 108H80Z" fill="white" opacity=".11"/>
       <circle cx="92" cy="141" r="14" fill="#9aacb4"/><circle cx="92" cy="141" r="11" fill="#331924"/>
       <circle cx="92" cy="141" r="8" fill="#912f31"/><circle cx="89" cy="138" r="2.5" fill="#fbc2b5"/>
       <g id="ml-led" opacity="0"><circle cx="92" cy="141" r="28" fill="url(#ml-glow)"/><circle cx="92" cy="141" r="6" fill="#fff3a4"/></g>
       <text x="114" y="147" font-weight="750" font-size="17" id="ml-rating"></text>
       <path d="M52 168H308" stroke="#97b2c1"/><path d="M52 169H308" stroke="white"/>
       <rect x="76" y="181" width="208" height="32" rx="7" fill="#7699ac"/>
       ${[115,158,202,245].map(x=>`<circle cx="${x}" cy="197" r="11" fill="#24465d"/><circle cx="${x}" cy="197" r="8" fill="url(#ml-metal)"/><path d="M${x-5} 200l10-6" stroke="#577082" stroke-width="2.6"/>`).join('')}
       ${[68,292].map(x=>`<circle cx="${x}" cy="29" r="5" fill="#9ab3be"/><path d="M${x-3} 29h6" stroke="#4d6c81" stroke-width="1.5"/>`).join('')}
      </g>
     </svg>
     <div class="ml-stat"><div>累计闪烁<strong id="ml-count"></strong></div><div>通电时间<strong id="ml-time"></strong></div></div>
     <div class="ml-line"><span>下一闪</span><div><i id="ml-progress"></i></div></div>
    </section>
    <section class="ml-controls">
      <p><b>imp 是英文 impulse（脉冲）的缩写。</b>红灯每闪一下，就发出 1 个脉冲。</p>
      <div class="ml-options"><b>每度闪几次</b><button data-n="3000">3000</button><button data-n="3200">3200</button></div>
      <div class="ml-read"><p id="ml-meaning"></p><strong id="ml-one"></strong></div>
      <div class="ml-options"><b>电器功率</b>${[500,1000,2000].map(p=>`<button data-w="${p}">${p} W</button>`).join('')}</div>
      <p id="ml-period"></p>
      <div class="ml-options ml-actions"><button class="blue" id="ml-play"></button><button id="ml-step">再闪一次</button><button id="ml-clear">归零</button></div>
      <small>切换表常数或功率会重新计时。试试功率翻倍，闪烁间隔怎么变？</small>
    </section>
  </div>
  <section class="ml-notes">
    <div class="ml-options"><button id="ml-why" aria-pressed="true">1 度电合多少焦耳？</button><button id="ml-case" aria-pressed="false">用闪烁次数解题</button></div>
    <div id="ml-derive">
      <p>1 度电就是 1 kW·h。功率为 1 kW 的电器连续工作 1 h，正好耗电 1 度。</p>
      <div class="ml-math"><span>1 kW = 1000 W = 1000 J/s</span><span>1 h = 60 × 60 s = 3600 s</span></div>
      <p>每秒用 1000 J，连续用 3600 秒。用电功公式 <b>W = Pt</b> 计算</p>
      <strong>1 kW·h = 1000 W × 3600 s = 3 600 000 J = 3.6 × 10⁶ J</strong>
    </div>
    <div id="ml-example" hidden></div>
  </section>`
  document.body.append(m)
  const $=key=>m.querySelector('#ml-'+key)
  const interval=()=>3600000/N/watts
  const fmt=n=>String(+n.toFixed(5))
  function paint(pulse=true){
    const cycles=elapsed/interval(), n=Math.floor(cycles+1e-9)
    if(n!==flashes && pulse && n>0){
      $('led').getAnimations().forEach(a=>a.cancel())
      $('led').animate([{opacity:1},{opacity:1,offset:.35},{opacity:0}],{duration:240})
    }
    flashes=n
    $('display').textContent=(elapsed*watts/3600000).toFixed(6)
    $('count').textContent=n+' 次'
    $('time').textContent=+elapsed.toFixed(running?1:4)+' s'
    $('progress').style.transform='scaleX('+Math.max(0,cycles-n)+')'
  }
  function tick(now){
    if(!m.open || !running)return
    if(last)elapsed+=Math.max(0,now-last)/1000
    last=now
    paint()
    frame=requestAnimationFrame(tick)
  }
  function play(on){
    cancelAnimationFrame(frame)
    last=0
    running=on
    $('play').textContent=on?'暂停':'播放'
    if(on&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  function reset(){
    elapsed=0
    $('led').getAnimations().forEach(a=>a.cancel())
    const j=3600000/N
    $('rating').textContent=N+' imp/(kW·h)'
    $('meaning').textContent='每用 1 度电闪 '+N+' 次。每闪一次用电 1/'+N+' 度。'
    $('one').textContent='每闪一次用电 3 600 000 ÷ '+N+' = '+j+' J'
    $('period').innerHTML=`每秒用 ${watts} J，每 <b>${fmt(interval())} 秒</b> 闪一次。`
    m.querySelectorAll('[data-n],[data-w]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===N||+b.dataset.w===watts)))
    $('example').innerHTML=`<p><b>用电量（度）= 实际闪烁次数 ÷ 每度电闪烁次数</b></p>`+(N===3000?
      `<p>只有一台电器工作，2 分钟闪了 100 次，平均功率是多少？</p>
       <p>① 用电量为 100 ÷ 3000 = 1/30 度。换成焦耳，3 600 000 ÷ 30 = 120 000 J。</p>
       <p>② 2 min = 120 s。<b>P = W/t = 120 000 J ÷ 120 s = 1000 W。</b></p>`:
      `<p>只有空调工作，电能表闪了 160 次，空调用了多少电？</p>
       <p>① 用电量为 <b>160 ÷ 3200 = 0.05 kW·h</b>，也就是 0.05 度电。</p>
       <p>② 换成焦耳，0.05 × 3 600 000 = 180 000 J。题目没有给时间，不能直接算出功率。</p>`)
    paint(false)
    play(running)
  }
  m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{N=+b.dataset.n;reset()})
  m.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{watts=+b.dataset.w;reset()})
  $('play').onclick=()=>play(!running)
  $('clear').onclick=()=>{play(false);reset()}
  $('step').onclick=()=>{play(false);elapsed=(flashes+1)*interval();paint()}
  function notes(example){
    $('derive').hidden=example
    $('example').hidden=!example
    $('why').setAttribute('aria-pressed',String(!example))
    $('case').setAttribute('aria-pressed',String(example))
  }
  $('why').onclick=()=>notes(false)
  $('case').onclick=()=>notes(true)
  const visibility=()=>play(running)
  document.addEventListener('visibilitychange',visibility)
  m.querySelector('.round').onclick=()=>m.close()
  m.addEventListener('close',()=>{
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange',visibility)
    m.remove()
    if(location.hash==='#meter')history.replaceState(null,'',location.pathname+location.search)
  },{once:true})
  m.showModal()
  reset()
}
