import * as THREE from 'three';

/* Romeo and Juliet: Live the Story — English B1 interactive 3D.
   Original educational retelling. Short Shakespeare quotations are public domain. */

const SCENES = [
  {
    id:'square', act:'Act 1 · Verona square', title:'Two Families, One Feud', word:'feud',
    pos:[-19,11], view:[-15.5,14.5], color:0xb5533c,
    bullets:[
      'Verona is a beautiful city, but two rich families hate each other.',
      'The Montagues and the Capulets have an old feud. Nobody remembers why it started.',
      'Their servants fight in the square. The Prince is very angry.',
      'He says: stop fighting, or you will pay with your lives.',
      'Romeo Montague is sad. He thinks he loves a girl called Rosaline.'
    ],
    quote:'“Two households, both alike in dignity…”',
    meaning:'Meaning: Two families, both rich and important, live in Verona — and they hate each other.',
    vocab:[['feud','a long, angry fight between families'],['servant','a person who works in a rich house'],['prince','the ruler of the city']],
    object:{id:'banner', name:'peace banner', task:'Drag the white peace banner to the fountain ring. Verona needs peace!',
      done:'You put the peace banner on the fountain. The Prince wants peace in Verona.'},
    read:'notice',
    quiz:{q:'Why is the Prince angry?', opts:['The families fight in the streets','The market is closed','Romeo is sad'], correct:0,
      ok:'Correct! The street fights make Verona dangerous.'}
  },
  {
    id:'ball', act:'Act 1 · Capulet palace', title:'The Masked Ball', word:'mask',
    pos:[-20,-11], view:[-16,-7.5], color:0x8c1d2f,
    bullets:[
      'Lord Capulet gives a great ball with music, candles and dancing.',
      'Romeo goes to the ball with a mask. He is a Montague, so it is dangerous!',
      'Romeo sees Juliet for the first time. She is beautiful, like a bright light.',
      'They talk, they dance, and they kiss. It is love at first sight.',
      'Then Romeo learns the truth: Juliet is a Capulet!'
    ],
    quote:'“O, she doth teach the torches to burn bright!”',
    meaning:'Meaning: Juliet is so beautiful that she makes the candles look less bright.',
    vocab:[['mask','a cover for your face'],['ball','a big formal dance party'],['at first sight','immediately, when you first see someone']],
    object:{id:'mask', name:'golden mask', task:'Drag the golden mask to Romeo, near the columns. He must hide his face!',
      done:'Romeo wears the mask. Now he can enter the Capulet ball.'},
    read:'invitation',
    quiz:{q:'Why does Romeo wear a mask at the ball?', opts:['He loves costumes','He is a Montague in a Capulet house','Juliet asks him to'], correct:1,
      ok:'Correct! Romeo is an enemy in the Capulet palace.'}
  },
  {
    id:'balcony', act:'Act 2 · Capulet garden, night', title:'The Balcony', word:'balcony',
    pos:[0,-12.5], view:[0,-7], color:0x2e5e8c,
    bullets:[
      'At night, Romeo climbs into the Capulet garden. It is very dangerous.',
      'Juliet comes to her balcony. She talks to the stars about Romeo.',
      'She asks: why must you be a Montague? A name is not important.',
      'Romeo speaks to her. They promise to marry tomorrow.',
      'The Nurse calls Juliet inside. The lovers must say good night.'
    ],
    quote:'“What’s in a name? That which we call a rose / By any other name would smell as sweet.”',
    meaning:'Meaning: A name does not change a person. Romeo is Romeo, with or without the name Montague.',
    vocab:[['balcony','a small platform outside an upstairs window'],['promise','to say you will certainly do something'],['name','the word people call you']],
    object:{id:'rose', name:'red rose', task:'Drag the red rose to the ring under Juliet’s balcony.',
      done:'The rose is under the balcony. “By any other name would smell as sweet.”'},
    read:'balconyNote',
    quiz:{q:'What does Juliet mean by “What’s in a name?”', opts:['Names are very important','A name does not change who you are','Romeo needs a new name'], correct:1,
      ok:'Correct! For Juliet, love is more important than a family name.'}
  },
  {
    id:'friar', act:'Act 2 · Friar Laurence’s cell', title:'The Secret Marriage', word:'friar',
    pos:[18,-11], view:[14.5,-7.5], color:0x5a6e46,
    bullets:[
      'Friar Laurence is a kind old man. He knows plants, herbs and medicine.',
      'Romeo asks him: please marry Juliet and me today, in secret.',
      'The Friar is surprised, but he hopes the marriage can bring peace.',
      'Romeo and Juliet marry in the Friar’s small cell. Only the Nurse knows.',
      'For one short moment, the two lovers are truly happy.'
    ],
    quote:'“For this alliance may so happy prove / To turn your households’ rancour to pure love.”',
    meaning:'Meaning: The Friar hopes this marriage can change the families’ hate into love.',
    vocab:[['friar','a religious man who lives simply'],['secret','known by very few people'],['marry','to become husband and wife']],
    object:{id:'letter', name:'Friar’s letter', task:'Drag the Friar’s letter to the messenger’s post by the road.',
      done:'The letter is with the messenger. Remember it — later, it will not arrive in time.'},
    read:'potionNote',
    quiz:{q:'Why does the Friar marry Romeo and Juliet?', opts:['He wants money','He hopes it brings peace to the families','Juliet’s father asks him'], correct:1,
      ok:'Correct! The Friar hopes love can end the feud.'}
  },
  {
    id:'duel', act:'Act 3 · A street in Verona', title:'The Duel and Exile', word:'exile',
    pos:[20,3], view:[16,6.5], color:0x704214,
    bullets:[
      'Tybalt, Juliet’s cousin, wants to fight Romeo. Romeo says no: now they are family.',
      'Mercutio, Romeo’s best friend, fights Tybalt instead — and Mercutio dies.',
      'Romeo is full of anger and sorrow. He fights Tybalt, and Tybalt dies too.',
      'The Prince does not kill Romeo, but he exiles him from Verona forever.',
      'Romeo must leave Juliet and go to Mantua. Their happiness is broken.'
    ],
    quote:'“A plague o’ both your houses!”',
    meaning:'Meaning: Mercutio curses both families. Their feud kills innocent people.',
    vocab:[['duel','a fight between two people with swords'],['exile','to force someone to leave their home city'],['sorrow','great sadness']],
    object:{id:'key', name:'city gate key', task:'Drag the big key to the exile gate. Romeo must leave Verona.',
      done:'The gate opens. Romeo rides to Mantua, far from Juliet.'},
    read:'decree',
    quiz:{q:'What does the Prince do to Romeo?', opts:['He makes him prince','He exiles him from Verona','He sends him to the ball'], correct:1,
      ok:'Correct! Romeo must live in Mantua, away from Juliet.'}
  },
  {
    id:'tomb', act:'Acts 4–5 · The Capulet tomb', title:'The Potion and the Tomb', word:'potion',
    pos:[19,13], view:[15,10], color:0x3d3554,
    bullets:[
      'Juliet’s father wants her to marry Paris. Juliet asks the Friar for help.',
      'The Friar gives her a potion. She will sleep like a dead person for two days.',
      'His letter to Romeo does not arrive. Romeo hears only: “Juliet is dead.”',
      'In the tomb, Romeo drinks poison. Juliet wakes, sees him, and dies too.',
      'The two families finally make peace — but too late. Love ends the feud.'
    ],
    quote:'“For never was a story of more woe / Than this of Juliet and her Romeo.”',
    meaning:'Meaning: There is no sadder story in the world than the story of Romeo and Juliet.',
    vocab:[['potion','a special drink with a strong effect'],['tomb','a stone room for dead people'],['poison','a drink that kills']],
    object:{id:'candle', name:'tomb candle', task:'Drag the candle to the tomb door to light the dark crypt.',
      done:'The candle lights the tomb. Here the sad story ends — and the families make peace.'},
    read:'tombStone',
    quiz:{q:'Why does the Friar’s plan fail?', opts:['The potion is water','The letter does not arrive in time','Juliet wakes too early'], correct:1,
      ok:'Correct! Bad timing and one lost letter destroy the plan.'}
  }
];

const READINGS = {
  notice:{title:'The Prince’s Notice', body:`<div class="letter"><p><strong>By order of the Prince of Verona</strong></p>
    <p>Montagues and Capulets: stop your fights in my streets.
    Verona is a city of peace, markets and music — not of swords.</p>
    <p>Whoever starts the next fight will pay with his life.</p></div>
    <p>Read carefully: the Prince is serious. The next fight will change everything.</p>`},
  invitation:{title:'Invitation to the Ball', body:`<div class="letter"><p><strong>Lord Capulet invites you</strong></p>
    <p>to a masked ball at the Capulet palace, tonight at nine.
    Music, dancing, candles and sweet wine for all our friends.</p>
    <p>Wear a mask. Bring your best smile.</p></div>
    <p>Romeo is not invited — he is a Montague. But with a mask, who can know?</p>`},
  balconyNote:{title:'Juliet’s Words', body:`<div class="letter"><p>“O Romeo, Romeo! Wherefore art thou Romeo?</p>
    <p>Deny thy father and refuse thy name;
    or, if thou wilt not, be but sworn my love,
    and I’ll no longer be a Capulet.”</p></div>
    <p>In simple words: “Romeo, why must you be a Montague?
    Forget your family name, or love me — and I will forget mine.”</p>`},
  potionNote:{title:'The Friar’s Potion Note', body:`<div class="letter"><p><strong>Friar Laurence — private notes</strong></p>
    <p>This potion makes a person sleep deeply for two days.
    The body is cold and still, like a dead body — but the person is alive.</p>
    <p>Use with great care. A letter must explain everything.</p></div>
    <p>The Friar’s plan is clever, but it needs perfect timing — and one letter.</p>`},
  decree:{title:'The Prince’s Decree', body:`<div class="letter"><p><strong>Romeo Montague is exiled from Verona.</strong></p>
    <p>He must leave the city today and live in Mantua.
    If he returns to Verona, he will die.</p></div>
    <p>Romeo cries: exile is worse than death, because Juliet is in Verona.</p>`},
  tombStone:{title:'Words on the Tomb', body:`<div class="letter"><p>Here lie Romeo and Juliet,</p>
    <p>two young lovers from two enemy families.
    Their love was stronger than hate,
    but their story ended in sorrow.</p>
    <p>Verona, remember them — and keep the peace.</p></div>
    <p>The Montagues and Capulets build golden statues of the lovers. The feud is over.</p>`}
};

const $ = s => document.querySelector(s);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('ontouchstart' in window) document.body.classList.add('touch');

const state = {
  mode:'start', currentScene:-1, guidedIndex:0, guidedPaused:false,
  words:new Set(), objects:new Set(), carried2d:new Set()
};

function announce(msg){ $('#liveRegion').textContent = msg; }
let toastTimer = 0;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.style.display = 'block';
  announce(msg);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ t.style.display='none'; }, 5200);
}
function updateProgress(){
  $('#progressPill').textContent =
    `Progress: ${state.words.size} / 6 story words · Objects: ${state.objects.size} / 6`;
  const pp = $('#pathProgress');
  if (pp) pp.textContent = `Words: ${state.words.size}/6 · Objects: ${state.objects.size}/6.`;
  document.querySelectorAll('#badges .badge').forEach((b,i)=>{
    b.classList.toggle('got', state.words.has(SCENES[i].word));
  });
  document.querySelectorAll('#finaleBox').forEach(f=>f.classList.toggle('show', state.words.size===6));
}
function buildBadges(){
  $('#badges').innerHTML = SCENES.map(s=>`<span class="badge">${s.word}</span>`).join('');
}
function completeObject(scene, from2d=false){
  if (!state.objects.has(scene.object.id)){
    state.objects.add(scene.object.id);
    toast(scene.object.done);
  }
  updateProgress(); refreshObjectUI(); refresh2DObjects();
  if (window.__rj3d) window.__rj3d.markObjectDone(scene.object.id, from2d);
}
function refreshObjectUI(){
  if (state.currentScene < 0) return;
  const s = SCENES[state.currentScene], done = state.objects.has(s.object.id);
  const el = $('#panelObject');
  el.className = 'object-task' + (done ? ' done' : '');
  el.innerHTML = `<strong>Object task — ${s.object.name}:</strong> ${done ? '✓ ' + s.object.done : s.object.task}`;
}
function renderQuiz(container, scene){
  const done = state.words.has(scene.word);
  container.innerHTML = `<h3>Quiz — win the word “${scene.word}”</h3>
    <p>${scene.quiz.q}</p>` +
    scene.quiz.opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('') +
    `<p class="feedback" aria-live="polite">${done ? '✓ ' + scene.quiz.ok : ''}</p>`;
  container.querySelectorAll('.opt').forEach(b=>{
    if (done && +b.dataset.i === scene.quiz.correct) b.classList.add('correct');
    b.addEventListener('click', ()=>{
      const fb = container.querySelector('.feedback');
      if (+b.dataset.i === scene.quiz.correct){
        b.classList.add('correct');
        if (!state.words.has(scene.word)){
          state.words.add(scene.word);
          toast(`You collected the story word “${scene.word}”! (${state.words.size}/6)`);
        }
        fb.textContent = '✓ ' + scene.quiz.ok;
        updateProgress(); refreshAllQuizzes();
      } else {
        b.classList.add('wrong');
        fb.textContent = 'Not quite. Read the scene again and try another answer.';
      }
    });
  });
}
function refreshAllQuizzes(){
  document.querySelectorAll('[data-quiz]').forEach(el=>{
    renderQuiz(el, SCENES[+el.dataset.quiz]);
  });
  if (state.currentScene >= 0) renderQuiz($('#panelQuiz'), SCENES[state.currentScene]);
}
function openScene(index, {focus=true}={}){
  state.currentScene = index;
  const s = SCENES[index];
  $('#panelAct').textContent = s.act;
  $('#panelTitle').textContent = `${index+1}. ${s.title}`;
  $('#panelBullets').innerHTML = s.bullets.map(b=>`<li>${b}</li>`).join('');
  $('#panelQuote').textContent = s.quote;
  $('#panelQuoteMeaning').textContent = s.meaning;
  $('#panelChips').innerHTML = s.vocab.map(([w,d])=>`<span class="chip"><b>${w}</b> — ${d}</span>`).join('');
  refreshObjectUI();
  const r = READINGS[s.read];
  $('#panelRead').innerHTML = `<button class="btn small secondary" id="btnRead">📖 Read: ${r.title}</button>`;
  $('#btnRead').addEventListener('click', ()=>openReader(s.read));
  renderQuiz($('#panelQuiz'), s);
  const panel = $('#panel');
  panel.classList.add('open'); panel.setAttribute('aria-hidden','false');
  updateProgress();
  announce(`Scene ${index+1}: ${s.title}`);
  if (focus) $('#closePanel').focus({preventScroll:true});
}
function closePanel(){
  const panel = $('#panel');
  panel.classList.remove('open'); panel.setAttribute('aria-hidden','true');
}
$('#closePanel').addEventListener('click', closePanel);

let lastFocus = null;
function openReader(key){
  const r = READINGS[key]; if (!r) return;
  lastFocus = document.activeElement;
  $('#readerTitle').textContent = r.title;
  $('#readerBody').innerHTML = r.body;
  $('#reader').hidden = false;
  $('#closeReader').focus();
  announce('Reading: ' + r.title);
}
function closeReader(){
  $('#reader').hidden = true;
  if (lastFocus) lastFocus.focus({preventScroll:true});
}
$('#closeReader').addEventListener('click', closeReader);
$('#reader').addEventListener('click', e=>{ if (e.target.id==='reader') closeReader(); });
document.addEventListener('keydown', e=>{
  if (e.key === 'Escape'){ closeReader(); closePanel(); }
});

/* ---------- 2D accessible path ---------- */
function build2D(){
  $('#cards').innerHTML = SCENES.map((s,i)=>`
    <article class="card" aria-labelledby="cardTitle${i}">
      <p class="act">${s.act}</p>
      <h3 id="cardTitle${i}">${i+1}. ${s.title}</h3>
      <ul>${s.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>
      <blockquote class="quote"><p>${s.quote}</p><footer>${s.meaning}</footer></blockquote>
      <div class="chips">${s.vocab.map(([w,d])=>`<span class="chip"><b>${w}</b> — ${d}</span>`).join('')}</div>
      <div class="object-task" data-object-box="${i}">
        <strong>Object activity — ${s.object.name}:</strong>
        <p>${s.object.task}</p>
        <div class="object-activity">
          <button data-pick="${i}">Pick up the ${s.object.name}</button>
          <span class="arrow" aria-hidden="true">→</span>
          <button data-place="${i}">Put it in the glowing ring</button>
        </div>
        <p class="object-feedback" aria-live="polite"></p>
      </div>
      <div class="read-row"><button class="btn small secondary" data-read="${s.read}">📖 Read: ${READINGS[s.read].title}</button></div>
      <div class="quiz" data-quiz="${i}"></div>
    </article>`).join('');
  document.querySelectorAll('[data-read]').forEach(b=>
    b.addEventListener('click', ()=>openReader(b.dataset.read)));
  document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click', ()=>{
    const i = +b.dataset.pick, s = SCENES[i];
    if (state.objects.has(s.object.id)) return;
    state.carried2d.add(s.object.id);
    b.classList.add('picked');
    b.closest('.object-task').querySelector('.object-feedback').textContent =
      `You are carrying the ${s.object.name}. Now put it in the glowing ring.`;
  }));
  document.querySelectorAll('[data-place]').forEach(b=>b.addEventListener('click', ()=>{
    const i = +b.dataset.place, s = SCENES[i];
    const fb = b.closest('.object-task').querySelector('.object-feedback');
    if (state.objects.has(s.object.id)){ fb.textContent = '✓ ' + s.object.done; return; }
    if (!state.carried2d.has(s.object.id)){
      fb.textContent = `First pick up the ${s.object.name}.`; return;
    }
    state.carried2d.delete(s.object.id);
    completeObject(s, true);
  }));
  refreshAllQuizzes(); refresh2DObjects();
}
function refresh2DObjects(){
  SCENES.forEach((s,i)=>{
    const box = document.querySelector(`[data-object-box="${i}"]`);
    if (!box) return;
    const done = state.objects.has(s.object.id);
    box.classList.toggle('done', done);
    if (done){
      box.querySelector('.object-feedback').textContent = '✓ ' + s.object.done;
      box.querySelectorAll('button').forEach(b=>b.classList.add('done'));
    }
  });
}

/* ---------- modes ---------- */
function showStart(){
  state.mode = 'start';
  $('#start').style.display = 'flex';
  $('#hud').style.display = 'none';
  $('#controlsHelp').style.display = 'none';
  $('#guidedBar').style.display = 'none';
  $('#joystick').classList.remove('on'); resetJoystick();
  $('#path2d').classList.remove('open');
  closePanel();
}
function enter3D(mode){
  state.mode = mode;
  $('#start').style.display = 'none';
  $('#path2d').classList.remove('open');
  $('#hud').style.display = 'flex';
  $('#controlsHelp').style.display = 'block';
  $('#joystick').classList.add('on');
  $('#guidedBar').style.display = mode==='guided' ? 'flex' : 'none';
  init3D().catch(showFallback);
}
function show2D(){
  state.mode = '2d';
  $('#start').style.display = 'none';
  $('#hud').style.display = 'none';
  $('#controlsHelp').style.display = 'none';
  $('#guidedBar').style.display = 'none';
  $('#joystick').classList.remove('on'); resetJoystick();
  closePanel();
  build2D();
  $('#path2d').classList.add('open');
  updateProgress();
}
$('#btnExplore').addEventListener('click', ()=>enter3D('free'));
$('#btnGuided').addEventListener('click', ()=>{ enter3D('guided'); guidedGo(0); });
$('#btn2d').addEventListener('click', show2D);
$('#btnHud2d').addEventListener('click', show2D);
$('#btnHome').addEventListener('click', showStart);
$('#btnBackFrom2d').addEventListener('click', showStart);

function guidedGo(index){
  state.guidedIndex = Math.max(0, Math.min(SCENES.length-1, index));
  state.guidedPaused = false;
  $('#gPause').textContent = 'Pause';
  $('#gWhere').textContent = `Scene ${state.guidedIndex+1} / 6 · ${SCENES[state.guidedIndex].title}`;
  if (window.__rj3d) window.__rj3d.walkToScene(state.guidedIndex);
  else pendingGuided = state.guidedIndex;
}
let pendingGuided = -1;
$('#gNext').addEventListener('click', ()=>guidedGo(state.guidedIndex+1));
$('#gPrev').addEventListener('click', ()=>guidedGo(state.guidedIndex-1));
$('#gPause').addEventListener('click', ()=>{
  state.guidedPaused = !state.guidedPaused;
  $('#gPause').textContent = state.guidedPaused ? 'Resume' : 'Pause';
  if (window.__rj3d) window.__rj3d.setGuidedPaused(state.guidedPaused);
});
$('#gExit').addEventListener('click', ()=>{
  state.mode = 'free';
  $('#guidedBar').style.display = 'none';
  if (window.__rj3d) window.__rj3d.cancelWalk();
  toast('Guided story finished. Explore Verona freely!');
});
function showFallback(err){
  console.error(err);
  const f = $('#fallback');
  f.style.display = 'block';
  f.innerHTML = `<strong>The 3D Verona could not start on this device.</strong>
    You can still live the whole story in the <button class="btn small" id="fb2d">2D accessible path</button>.`;
  $('#fb2d').addEventListener('click', ()=>{ f.style.display='none'; show2D(); });
}
buildBadges(); updateProgress();

/* ============================================================
   3D Verona — detailed Renaissance city, procedural PBR textures
   ============================================================ */
let renderer, scene, camera, clock, protagonist, playerParts = {};
let camYaw = 0, camPitch = 0.30, camDist = 14;
const player = { pos:new THREE.Vector3(0,0,16), angle:Math.PI, moving:false, walkTarget:null, walkScene:-1 };
const keys = {};
const joystick = {x:0, y:0, magnitude:0, active:false, pointerId:null}; // x: right+, y: down+ (screen space)
function resetJoystick(){
  joystick.x=0; joystick.y=0; joystick.magnitude=0; joystick.active=false; joystick.pointerId=null;
  const joy=document.querySelector('#joystick'), knob=document.querySelector('#joystickKnob');
  if (joy) joy.classList.remove('active');
  if (knob) knob.style.transform='translate(-50%,-50%)';
}
const colliders = [];           // {minX,maxX,minZ,maxZ}
const clickables = [];          // meshes with userData.action
const draggables = {};          // objectId -> {group, target:Vector3, ring, sceneIndex, homeY}
const animated = [];            // {obj, fn(t)}
let nearestScene = -1, inited = false, initPromise = null;
const BOUNDS = {minX:-31, maxX:31, minZ:-19.5, maxZ:19.5};

function canvasTex(w,h,draw,repeatX=1,repeatY=1){
  const c = document.createElement('canvas'); c.width=w; c.height=h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeatX,repeatY);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function grain(ctx,w,h,n,alpha){
  for (let i=0;i<n;i++){
    ctx.fillStyle = `rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:240},220,${Math.random()*alpha})`;
    ctx.fillRect(Math.random()*w, Math.random()*h, 2, 2);
  }
}
const TEX = {};
function makeTextures(){
  TEX.cobble = canvasTex(512,512,(x,w,h)=>{
    x.fillStyle='#8a7a68'; x.fillRect(0,0,w,h);
    const rows=14;
    for(let r=0;r<rows;r++) for(let cix=0;cix<14;cix++){
      const px=cix*37+(r%2?18:0)-18, py=r*37;
      const tone=118+Math.random()*38;
      x.fillStyle=`rgb(${tone+18},${tone},${tone-22})`;
      x.beginPath(); x.ellipse(px+18,py+18,16.5,15,0,0,7); x.fill();
      x.fillStyle='rgba(255,240,210,.16)';
      x.beginPath(); x.ellipse(px+13,py+12,9,6,-.5,0,7); x.fill();
    }
    grain(x,w,h,2600,.10);
  },24,16);
  TEX.stone = canvasTex(512,512,(x,w,h)=>{
    x.fillStyle='#b8a88e'; x.fillRect(0,0,w,h);
    for(let r=0;r<6;r++) for(let cix=0;cix<4;cix++){
      const px=cix*128+(r%2?64:0)-64, py=r*86, tone=168+Math.random()*30;
      x.fillStyle=`rgb(${tone+14},${tone-2},${tone-34})`;
      x.fillRect(px+3,py+3,122,80);
      x.fillStyle='rgba(90,70,50,.25)'; x.fillRect(px+3,py+76,122,7);
    }
    grain(x,w,h,3200,.12);
  },2,1.4);
  TEX.brick = canvasTex(512,512,(x,w,h)=>{
    x.fillStyle='#cbb59a'; x.fillRect(0,0,w,h);
    for(let r=0;r<16;r++) for(let cix=0;cix<6;cix++){
      const px=cix*86+(r%2?43:0)-43, py=r*32;
      const red=138+Math.random()*42;
      x.fillStyle=`rgb(${red},${red*.52|0},${red*.38|0})`;
      x.fillRect(px+2,py+2,82,28);
      x.fillStyle='rgba(255,220,190,.14)'; x.fillRect(px+2,py+2,82,6);
    }
    grain(x,w,h,2400,.10);
  },2.4,1.6);
  TEX.plaster = tint => canvasTex(256,256,(x,w,h)=>{
    x.fillStyle=tint; x.fillRect(0,0,w,h);
    for(let i=0;i<26;i++){
      x.fillStyle=`rgba(120,85,55,${.04+Math.random()*.07})`;
      x.beginPath(); x.ellipse(Math.random()*w,Math.random()*h,20+Math.random()*55,12+Math.random()*34,Math.random()*3,0,7); x.fill();
    }
    grain(x,w,h,1800,.08);
  },1.6,1.2);
  TEX.roof = canvasTex(256,256,(x,w,h)=>{
    x.fillStyle='#7c3a26'; x.fillRect(0,0,w,h);
    for(let r=0;r<8;r++) for(let cix=0;cix<8;cix++){
      const tone=118+Math.random()*46;
      x.fillStyle=`rgb(${tone+34},${tone*.48|0},${tone*.3|0})`;
      x.beginPath(); x.arc(cix*32+16, r*32+30, 17, Math.PI, 0); x.fill();
      x.fillStyle='rgba(60,25,15,.35)'; x.fillRect(cix*32, r*32+28, 32, 4);
    }
    grain(x,w,h,1200,.09);
  },3,2);
  TEX.wood = canvasTex(256,256,(x,w,h)=>{
    x.fillStyle='#7a5230'; x.fillRect(0,0,w,h);
    for(let p=0;p<5;p++){
      x.fillStyle=`rgba(${100+Math.random()*40|0},64,34,.55)`;
      x.fillRect(0,p*52,w,50);
      x.strokeStyle='rgba(50,30,14,.6)'; x.beginPath(); x.moveTo(0,p*52); x.lineTo(w,p*52); x.stroke();
      for(let i=0;i<9;i++){
        x.strokeStyle=`rgba(60,38,18,${.16+Math.random()*.2})`;
        x.beginPath(); const y=p*52+6+Math.random()*42;
        x.moveTo(0,y); x.bezierCurveTo(w*.3,y+3,w*.6,y-3,w,y+2); x.stroke();
      }
    }
    grain(x,w,h,900,.07);
  },1.4,1.4);
  TEX.marble = canvasTex(256,256,(x,w,h)=>{
    x.fillStyle='#e8e2d4'; x.fillRect(0,0,w,h);
    for(let i=0;i<22;i++){
      x.strokeStyle=`rgba(140,135,150,${.12+Math.random()*.22})`; x.lineWidth=1+Math.random()*2;
      x.beginPath(); let px=Math.random()*w, py=0; x.moveTo(px,py);
      while(py<h){ py+=24; px+=(Math.random()-.5)*46; x.lineTo(px,py); }
      x.stroke();
    }
    grain(x,w,h,700,.05);
  },1,1);
  TEX.fabric = tint => canvasTex(128,128,(x,w,h)=>{
    x.fillStyle=tint; x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,235,190,.20)';
    for(let i=0;i<w;i+=16) for(let j=0;j<h;j+=16){
      x.beginPath(); x.moveTo(i+8,j+2); x.lineTo(i+14,j+8); x.lineTo(i+8,j+14); x.lineTo(i+2,j+8); x.fill();
    }
    grain(x,w,h,500,.06);
  },2,2);
}
function mat(opts){ return new THREE.MeshStandardMaterial(Object.assign({roughness:.85, metalness:0}, opts)); }
function box(w,h,d,material,x=0,y=0,z=0,ry=0){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
  m.position.set(x,y,z); m.rotation.y = ry;
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
function cyl(rt,rb,h,material,x=0,y=0,z=0,seg=18){
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg), material);
  m.position.set(x,y,z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function sph(r,material,x=0,y=0,z=0){
  const m = new THREE.Mesh(new THREE.SphereGeometry(r,20,16), material);
  m.position.set(x,y,z); m.castShadow = true;
  return m;
}
function addCollider(cx,cz,hw,hd){
  colliders.push({minX:cx-hw,maxX:cx+hw,minZ:cz-hd,maxZ:cz+hd});
}
function textSprite(text, {size=44, fg='#fff3da', bg='rgba(43,29,22,.82)', scale=1}={}){
  const c = document.createElement('canvas'); c.width=512; c.height=128;
  const x = c.getContext('2d');
  x.fillStyle=bg;
  x.beginPath(); x.roundRect(6,18,500,92,26); x.fill();
  x.strokeStyle='#c9973f'; x.lineWidth=5; x.stroke();
  x.fillStyle=fg; x.font=`bold ${size}px Georgia, serif`;
  x.textAlign='center'; x.textBaseline='middle';
  x.fillText(text,256,66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map:t, transparent:true, depthTest:false}));
  s.scale.set(3.4*scale, .85*scale, 1);
  return s;
}
function signBoard(lines, w=2.6, h=1.5, bg='#f6e8cc', fg='#4a2c18'){
  const tex = canvasTex(512,320,(x,cw,ch)=>{
    x.fillStyle=bg; x.fillRect(0,0,cw,ch);
    x.strokeStyle='#8a6420'; x.lineWidth=14; x.strokeRect(10,10,cw-20,ch-20);
    x.fillStyle=fg; x.textAlign='center';
    lines.forEach((ln,i)=>{
      x.font = `${i===0?'bold ':''}${i===0?52:40}px Georgia, serif`;
      x.fillText(ln, cw/2, 92+i*62);
    });
    grain(x,cw,ch,500,.06);
  });
  const g = new THREE.Group();
  const board = box(w,h,.09, mat({map:tex, roughness:.9}), 0,0,0);
  g.add(board);
  const postM = mat({map:TEX.wood, roughness:.95});
  g.add(box(.11,1.5,.11,postM,-w/2+.25,-h/2-.55,-.05));
  g.add(box(.11,1.5,.11,postM, w/2-.25,-h/2-.55,-.05));
  return g;
}

/* Renaissance person: recognisable period clothing, full figure */
function makePerson({skin=0xe8b48f, hair=0x3a2415, top=0x6e1423, skirt=null, hose=0x3d3554,
                     dress=false, hat=null, beard=false, label=null, labelScale=.72}={}){
  const g = new THREE.Group();
  const skinM = mat({color:skin, roughness:.65});
  const hairM = mat({color:hair, roughness:.9});
  const topM = mat({map:TEX.fabric('#'+new THREE.Color(top).getHexString()), roughness:.8});
  const goldM = mat({color:0xc9973f, roughness:.35, metalness:.75});
  const parts = {};
  if (dress){
    const skirtM = mat({map:TEX.fabric('#'+new THREE.Color(skirt??top).getHexString()), roughness:.85});
    const skirtMesh = cyl(.30,.78,1.25,skirtM,0,.63,0,22); g.add(skirtMesh);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(.76,.035,10,32), goldM);
    hem.rotation.x = Math.PI/2; hem.position.y = .06; g.add(hem);
    g.add(cyl(.27,.32,.62,topM,0,1.52,0,18));                    // bodice
    g.add(cyl(.30,.27,.16,mat({color:0xf6ead2,roughness:.9}),0,1.86,0,18)); // chemise neckline
  } else {
    const hoseM = mat({color:hose, roughness:.9});
    for (const side of [-1,1]){
      const leg = new THREE.Group(); leg.position.set(.15*side,.98,0);
      leg.add(cyl(.105,.085,.92,hoseM,0,-.46,0,12));
      leg.add(box(.17,.1,.34,mat({color:0x4a2c18,roughness:.7}),0,-.94,.07)); // shoe
      g.add(leg); parts[side<0?'legL':'legR'] = leg;
    }
    g.add(cyl(.34,.42,.72,topM,0,1.34,0,18));                    // doublet
    const belt = cyl(.435,.435,.11,mat({color:0x4a2c18,roughness:.7}),0,1.02,0,18); g.add(belt);
    g.add(box(.14,.1,.04,goldM,0,1.02,.43));                     // buckle
    for (let i=0;i<4;i++) g.add(sph(.032,goldM,0,1.18+i*.16,.40)); // buttons
    const collar = cyl(.20,.27,.15,mat({color:0xf6ead2,roughness:.9}),0,1.76,0,18); g.add(collar);
  }
  for (const side of [-1,1]){
    const arm = new THREE.Group(); arm.position.set(.40*side,1.68,0);
    const sleeve = cyl(.13,.10,.58,topM,0,-.26,0,12); arm.add(sleeve);
    arm.add(cyl(.085,.075,.34,mat({color:0xf6ead2,roughness:.9}),0,-.68,0,12)); // cuff/forearm
    arm.add(sph(.085,skinM,0,-.90,0));                            // hand
    arm.rotation.z = side*.16;
    g.add(arm); parts[side<0?'armL':'armR'] = arm;
  }
  const head = new THREE.Group(); head.position.y = 2.02;
  head.add(sph(.245,skinM,0,.12,0));
  head.add(sph(.045,skinM,0,.08,.24));                            // nose
  for (const side of [-1,1]) head.add(sph(.028,mat({color:0x241612,roughness:.4}),.088*side,.17,.225)); // eyes
  const mouth = box(.09,.018,.02,mat({color:0x9a4a42,roughness:.6}),0,-.015,.238); head.add(mouth);
  const hairCap = sph(.262,hairM,0,.20,-.035); hairCap.scale.set(1,.88,1); head.add(hairCap);
  if (dress){
    const bun = sph(.14,hairM,0,.34,-.20); head.add(bun);
    for (const side of [-1,1]){
      const lock = cyl(.055,.04,.5,hairM,.24*side,-.08,-.02,10); head.add(lock);
    }
    const band = new THREE.Mesh(new THREE.TorusGeometry(.255,.022,8,28), goldM);
    band.rotation.x = Math.PI/2.25; band.position.y = .30; head.add(band);
  }
  if (beard){
    const b = sph(.17,mat({color:0x8a8078,roughness:.95}),0,-.10,.13); b.scale.set(.95,1.25,.8); head.add(b);
  }
  if (hat==='cap'){
    const cap = cyl(.27,.285,.13,mat({color:top,roughness:.85}),0,.36,0,18); head.add(cap);
    head.add(sph(.05,goldM,.2,.42,.12));
  } else if (hat==='hood'){
    const hood = sph(.30,mat({color:0x6b5636,roughness:.95}),0,.16,-.06); hood.scale.set(1,1.08,1); head.add(hood);
  } else if (hat==='veil'){
    const veil = cyl(.30,.42,.75,mat({color:0xf6ead2,roughness:.9,transparent:true,opacity:.82}),0,.05,-.10,18);
    head.add(veil);
  }
  g.add(head); parts.head = head;
  if (label){
    const s = textSprite(label,{scale:labelScale,size:46});
    s.position.y = 2.95; g.add(s);
  }
  g.userData.parts = parts;
  return g;
}
function idlePerson(person, phase=0, amp=1){
  const p = person.userData.parts;
  animated.push({obj:person, fn:t=>{
    if (reducedMotion) return;
    const s = Math.sin(t*1.4+phase);
    person.position.y = Math.abs(Math.sin(t*1.4+phase))*.025*amp;
    if (p.armL) p.armL.rotation.x = s*.14*amp;
    if (p.armR) p.armR.rotation.x = -s*.14*amp;
    if (p.head) p.head.rotation.y = Math.sin(t*.55+phase)*.22*amp;
  }});
}

/* ---------- architecture ---------- */
function archedWindow(w=.85,h=1.5,lit=true){
  const g = new THREE.Group();
  const frameM = mat({map:TEX.stone, roughness:.9});
  const glassM = mat({color:lit?0xffc978:0x2c3e55, roughness:.18, metalness:.1,
                      emissive:lit?0xff9a3c:0x000000, emissiveIntensity:lit?.75:0});
  const shape = new THREE.Shape();
  shape.moveTo(-w/2,-h/2); shape.lineTo(-w/2,h/2-w/2);
  shape.absarc(0,h/2-w/2,w/2,Math.PI,0,true);
  shape.lineTo(w/2,-h/2); shape.closePath();
  const glass = new THREE.Mesh(new THREE.ShapeGeometry(shape), glassM);
  glass.position.z = .03; g.add(glass);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(w/2,.055,8,20,Math.PI), frameM);
  frame.position.set(0,h/2-w/2,.05); g.add(frame);
  g.add(box(.1,h,.1,frameM,-w/2-.02,0,.04));
  g.add(box(.1,h,.1,frameM, w/2+.02,0,.04));
  g.add(box(w+.34,.11,.2,frameM,0,-h/2-.04,.06));      // sill
  g.add(box(.045,h,.04,mat({color:0x3a2a1c,roughness:.8}),0,0,.06)); // mullion
  g.add(box(w,.045,.04,mat({color:0x3a2a1c,roughness:.8}),0,.05,.06));
  // shutters
  const shutM = mat({map:TEX.wood, roughness:.92});
  const sh1 = box(w*.52,h*.92,.05,shutM,-w/2-w*.28,0,.02); sh1.rotation.y=.28; g.add(sh1);
  const sh2 = box(w*.52,h*.92,.05,shutM, w/2+w*.28,0,.02); sh2.rotation.y=-.28; g.add(sh2);
  return g;
}
function palazzo(w,h,d,{wallTex=null, tint='#e6cf9f', floors=3, lit=true}={}){
  const g = new THREE.Group();
  const wallM = mat({map:wallTex || TEX.plaster(tint), roughness:.92});
  g.add(box(w,h,d,wallM,0,h/2,0));
  g.add(box(w+.25,.55,d+.25,mat({map:TEX.stone,roughness:.95}),0,.28,0)); // stone base
  g.add(box(w+.4,.32,d+.4,mat({map:TEX.stone,roughness:.9}),0,h+.1,0));  // cornice
  // tiled hip roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.74,1.9,4),
    mat({map:TEX.roof, roughness:.95}));
  roof.rotation.y = Math.PI/4;
  roof.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));
  roof.position.y = h+1.15; roof.castShadow = true; g.add(roof);
  const cols = Math.max(2, Math.round(w/2.6));
  for (let f=0;f<floors;f++){
    const y = 1.9 + f*((h-2.4)/Math.max(1,floors-1||1));
    if (y > h-.8) break;
    for (let cix=0;cix<cols;cix++){
      const x = -w/2 + (cix+.5)*(w/cols);
      if (f===0 && Math.abs(x)<1.1) continue; // door space
      const win = archedWindow(.82,1.45,lit && Math.random()>.25);
      win.position.set(x,y,d/2+.04); g.add(win);
    }
  }
  // arched wooden door with stone surround
  const door = new THREE.Group();
  door.add(box(1.5,2.5,.14,mat({map:TEX.stone,roughness:.9}),0,1.25,0));
  door.add(box(1.18,2.25,.18,mat({map:TEX.wood,roughness:.9}),0,1.13,.03));
  const arch = new THREE.Mesh(new THREE.TorusGeometry(.72,.11,8,20,Math.PI),mat({map:TEX.stone,roughness:.9}));
  arch.position.set(0,2.42,.05); door.add(arch);
  door.add(sph(.07,mat({color:0x2b2b2b,roughness:.4,metalness:.7}),.38,1.15,.16));
  door.position.set(0,0,d/2+.05); g.add(door);
  return g;
}
function placeBuilding(g,x,z,ry,collide=true){
  g.position.set(x,0,z); g.rotation.y = ry; scene.add(g);
  if (collide){
    // approximate footprint from bounding box
    const bb = new THREE.Box3().setFromObject(g);
    addCollider((bb.min.x+bb.max.x)/2,(bb.min.z+bb.max.z)/2,
      (bb.max.x-bb.min.x)/2-.25,(bb.max.z-bb.min.z)/2-.25);
  }
  return g;
}
function cypress(x,z,s=1){
  const g = new THREE.Group();
  g.add(cyl(.09,.13,.8,mat({map:TEX.wood,roughness:.95}),0,.4,0,8));
  const leafM = mat({color:0x2e4d2a, roughness:.95});
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.62*s,3.6*s,12), leafM);
  cone.position.y = 2.4*s; cone.castShadow = true; g.add(cone);
  const cone2 = new THREE.Mesh(new THREE.ConeGeometry(.45*s,2.2*s,12), mat({color:0x3a5f33,roughness:.95}));
  cone2.position.y = 3.5*s; cone2.castShadow = true; g.add(cone2);
  g.position.set(x,0,z); scene.add(g); addCollider(x,z,.4,.4);
  return g;
}
function torch(x,z,h=2.6,withLight=false){
  const g = new THREE.Group();
  g.add(cyl(.05,.07,h,mat({color:0x2b2b2b,roughness:.5,metalness:.6}),0,h/2,0,10));
  g.add(cyl(.20,.10,.3,mat({color:0x3a3a3a,roughness:.45,metalness:.65}),0,h+.12,0,12));
  const flame = sph(.17,mat({color:0xffb84d,emissive:0xff8c1a,emissiveIntensity:2.4,roughness:.3}),0,h+.42,0);
  flame.scale.set(.8,1.5,.8); g.add(flame);
  if (withLight){
    const l = new THREE.PointLight(0xff9a3c,14,13,1.8); l.position.y = h+.55; g.add(l);
  }
  animated.push({obj:g,fn:t=>{ if(!reducedMotion){ flame.scale.y = 1.5+Math.sin(t*11+x)*.22; flame.rotation.z = Math.sin(t*7+z)*.09; }}});
  g.position.set(x,0,z); scene.add(g);
  return g;
}
function candle(x,y,z,parent,withLight=false){
  const g = new THREE.Group();
  g.add(cyl(.055,.065,.34,mat({color:0xf3e6c8,roughness:.55}),0,.17,0,12));
  const flame = sph(.05,mat({color:0xffc978,emissive:0xff9a3c,emissiveIntensity:2.6,roughness:.3}),0,.42,0);
  flame.scale.set(.75,1.6,.75); g.add(flame);
  if (withLight){ const l=new THREE.PointLight(0xffa64d,7,8,1.8); l.position.y=.55; g.add(l); }
  animated.push({obj:g,fn:t=>{ if(!reducedMotion) flame.scale.y=1.6+Math.sin(t*13+x*3+z)*.25; }});
  g.position.set(x,y,z); parent.add(g);
  return g;
}
function banner(x,z,color,ry=0){
  const g = new THREE.Group();
  g.add(cyl(.05,.05,4.4,mat({map:TEX.wood,roughness:.9}),0,2.2,0,8));
  const tex = canvasTex(128,256,(c2,w,h)=>{
    c2.fillStyle=color; c2.fillRect(0,0,w,h);
    c2.fillStyle='#c9973f'; c2.fillRect(0,0,w,16); c2.fillRect(0,h-16,w,16);
    c2.beginPath(); c2.arc(w/2,h/2,34,0,7); c2.fill();
    c2.fillStyle=color; c2.beginPath(); c2.arc(w/2,h/2,24,0,7); c2.fill();
  });
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.05,2.1,8,10),
    mat({map:tex,roughness:.9,side:THREE.DoubleSide}));
  cloth.position.set(.56,3.15,0); cloth.castShadow=true; g.add(cloth);
  animated.push({obj:g,fn:t=>{
    if (reducedMotion) return;
    const pos = cloth.geometry.attributes.position;
    for (let i=0;i<pos.count;i++){
      const px = pos.getX(i);
      pos.setZ(i, Math.sin(t*2.4+px*3+x)*.09*(px+.55));
    }
    pos.needsUpdate = true;
  }});
  g.position.set(x,0,z); g.rotation.y = ry; scene.add(g);
  return g;
}

function buildWorld(){
  scene.background = new THREE.Color(0x2c2340);
  scene.fog = new THREE.Fog(0x4a3550, 46, 105);
  // sunset sky dome
  const skyTex = canvasTex(64,512,(x,w,h)=>{
    const gr = x.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,'#1d2a52'); gr.addColorStop(.42,'#4a3a6e');
    gr.addColorStop(.68,'#b45a4a'); gr.addColorStop(.86,'#e8975a'); gr.addColorStop(1,'#f7c47e');
    x.fillStyle=gr; x.fillRect(0,0,w,h);
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(150,24,16),
    new THREE.MeshBasicMaterial({map:skyTex, side:THREE.BackSide, fog:false}));
  scene.add(sky);
  // moon + stars
  const moon = sph(3.2,new THREE.MeshBasicMaterial({color:0xf6ead2,fog:false}),-58,52,-95);
  moon.castShadow=false; scene.add(moon);
  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i=0;i<420;i++){
    const a=Math.random()*Math.PI*2, e=.35+Math.random()*1.1, r=140;
    starPos.push(Math.cos(a)*Math.cos(e)*r, Math.sin(e)*r, Math.sin(a)*Math.cos(e)*r);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos,3));
  scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xfff3da,size:1.15,sizeAttenuation:false,fog:false,transparent:true,opacity:.85})));

  scene.add(new THREE.HemisphereLight(0xaebfe8,0x7a5638,1.25));
  const sun = new THREE.DirectionalLight(0xffc088,2.6);
  sun.position.set(-38,34,18); sun.castShadow = true;
  sun.shadow.mapSize.set(1536,1536);
  sun.shadow.camera.left=-46; sun.shadow.camera.right=46;
  sun.shadow.camera.top=36; sun.shadow.camera.bottom=-36;
  sun.shadow.camera.far=120; sun.shadow.bias=-0.0006;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x7e93c9,.5);
  fill.position.set(30,26,-30); scene.add(fill);

  // cobbled ground + grass strips
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(76,52),
    mat({map:TEX.cobble, roughness:.94}));
  ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground);
  const grassM = mat({color:0x46663c, roughness:1});
  const garden = new THREE.Mesh(new THREE.PlaneGeometry(15,9), grassM);
  garden.rotation.x=-Math.PI/2; garden.position.set(0,.015,-13.5); garden.receiveShadow=true; scene.add(garden);

  /* --- city fabric: palazzi around the playable streets --- */
  const tints = ['#e6cf9f','#dfb98c','#e9dcc0','#d9a97e','#e2c9a8','#cfa583'];
  const north = [[-26,-23.5,11,10],[-14.5,-23.5,10,8.5],[13,-23.5,11,9.5],[25,-23.5,10,11]];
  north.forEach(([x,z,w,h],i)=>placeBuilding(
    palazzo(w,h,7,{tint:tints[i%6],wallTex:i%3===1?TEX.brick:null,floors:3}),x,z,0));
  const south = [[-25,23.5,12,9],[-12,23.5,11,10.5],[2,23.5,12,8.5],[15,23.5,11,10],[27,23.5,10,9]];
  south.forEach(([x,z,w,h],i)=>placeBuilding(
    palazzo(w,h,7,{tint:tints[(i+2)%6],wallTex:i%3===2?TEX.brick:null,floors:3}),x,z,Math.PI));
  const west = [[-35.5,-14,10,10],[-35.5,0,11,8.5],[-35.5,13,10,10.5]];
  west.forEach(([x,z,w,h],i)=>placeBuilding(
    palazzo(w,h,7,{tint:tints[(i+4)%6],floors:3}),x,z,Math.PI/2));
  const east = [[35.5,-15,10,9],[35.5,10,11,10.5]];
  east.forEach(([x,z,w,h],i)=>placeBuilding(
    palazzo(w,h,7,{tint:tints[(i+1)%6],wallTex:i?TEX.brick:null,floors:3}),x,z,-Math.PI/2));
  // bell tower (Torre dei Lamberti inspired)
  const tower = new THREE.Group();
  tower.add(box(4.4,17,4.4,mat({map:TEX.brick,roughness:.95}),0,8.5,0));
  tower.add(box(5.2,2.6,5.2,mat({map:TEX.stone,roughness:.9}),0,18.2,0));
  for (const [x,z,ry] of [[0,2.65,0],[0,-2.65,Math.PI],[2.65,0,Math.PI/2],[-2.65,0,-Math.PI/2]]){
    const win = archedWindow(1.1,2.1,true); win.position.set(x,18.2,z); win.rotation.y=ry; tower.add(win);
  }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(3.6,4.6,4),mat({map:TEX.roof,roughness:.95}));
  spire.rotation.y=Math.PI/4; spire.position.y=21.8; spire.castShadow=true; tower.add(spire);
  tower.add(sph(.32,mat({color:0xc9973f,roughness:.3,metalness:.8}),0,24.4,0));
  placeBuilding(tower,-30,-19,0);
  // market stalls in square
  for (const [x,z,ry,c] of [[-26,15,.4,'#8c1d2f'],[-13,16.5,-.3,'#1f4d4a'],[-25,6.5,1.2,'#b5533c']]){
    const stall = new THREE.Group();
    stall.add(box(3.2,.16,1.7,mat({map:TEX.wood,roughness:.9}),0,1.02,0));
    for (const [px,pz] of [[-1.5,-.75],[1.5,-.75],[-1.5,.75],[1.5,.75]])
      stall.add(cyl(.05,.05,2.3,mat({map:TEX.wood,roughness:.9}),px,1.15,pz,8));
    const canopyTex = canvasTex(128,128,(cx,w,h)=>{
      for(let i=0;i<8;i++){ cx.fillStyle=i%2?c:'#f6ead2'; cx.fillRect(i*16,0,16,h); }
    },2,1);
    const canopy = box(3.7,.09,2.3,mat({map:canopyTex,roughness:.9}),0,2.42,0);
    canopy.rotation.z=.1; stall.add(canopy);
    for (let i=0;i<7;i++)
      stall.add(sph(.17,mat({color:[0xc23b2a,0xe8975a,0x7a9a3f,0x8c1d2f][i%4],roughness:.6}),
        -1.2+i*.4,1.24,(i%2?.32:-.3)));
    stall.position.set(x,0,z); stall.rotation.y=ry; scene.add(stall); addCollider(x,z,1.8,1.1);
  }
  cypress(-8,17.5,1.1); cypress(9,17.5,1); cypress(-29,-5,1.2); cypress(29,-17,1.1); cypress(7,-16.5,.9);

  /* --- 1. Square: fountain, banners, notice --- */
  const fountain = new THREE.Group();
  const stoneM = mat({map:TEX.stone,roughness:.9});
  fountain.add(cyl(2.5,2.7,.75,stoneM,0,.38,0,26));
  const water = cyl(2.25,2.25,.1,mat({color:0x3d6e8c,roughness:.12,metalness:.25}),0,.72,0,26);
  fountain.add(water);
  fountain.add(cyl(.32,.48,1.7,stoneM,0,1.35,0,14));
  fountain.add(cyl(1.05,1.2,.28,stoneM,0,2.25,0,20));
  fountain.add(sph(.3,mat({map:TEX.marble,roughness:.35}),0,2.72,0));
  animated.push({obj:fountain,fn:t=>{ if(!reducedMotion) water.position.y=.72+Math.sin(t*2.2)*.02; }});
  fountain.position.set(-19,0,11); scene.add(fountain); addCollider(-19,11,2.8,2.8);
  banner(-23.5,14.5,'#8c1d2f',.5); banner(-14.5,14.5,'#1f4d4a',-.5);
  torch(-22.5,8,2.7,true); torch(-15.5,8,2.7,false);
  addReadable('notice', signBoard(['PRINCE’S','NOTICE','No fighting!']), -15.8, 1.75, 13.6, -.5);
  const servant1 = makePerson({top:0x8c1d2f,hose:0x5a4232,label:'Capulet servant'});
  servant1.position.set(-21.6,0,8.6); servant1.rotation.y=.8; scene.add(servant1); idlePerson(servant1,1,1.5);
  const servant2 = makePerson({top:0x1f4d4a,hose:0x3d3554,label:'Montague servant'});
  servant2.position.set(-16.6,0,8.4); servant2.rotation.y=-.8; scene.add(servant2); idlePerson(servant2,3,1.5);

  /* --- 2. Capulet ball pavilion --- */
  const ball = new THREE.Group();
  const dance = cyl(5.6,5.6,.14,mat({map:TEX.marble,roughness:.28}),0,.07,0,36);
  ball.add(dance);
  const marbleM = mat({map:TEX.marble,roughness:.4});
  for (let i=0;i<8;i++){
    const a = i/8*Math.PI*2, x=Math.cos(a)*5.9, z=Math.sin(a)*5.9;
    if (z>3.4 && Math.abs(x)<2.4) continue; // entrance gap (south)
    const col = new THREE.Group();
    col.add(box(.72,.4,.72,marbleM,0,.2,0));
    col.add(cyl(.27,.31,4.4,marbleM,0,2.6,0,16));
    col.add(box(.72,.38,.72,marbleM,0,4.95,0));
    col.position.set(x,0,z); ball.add(col);
  }
  const ballRoof = new THREE.Mesh(new THREE.ConeGeometry(7.6,2.5,8),mat({map:TEX.roof,roughness:.95}));
  ballRoof.position.y=6.4; ballRoof.castShadow=true; ball.add(ballRoof);
  ball.add(cyl(6.3,6.3,.35,mat({map:TEX.stone,roughness:.9}),0,5.25,0,8));
  // chandelier
  const chand = new THREE.Group();
  chand.add(cyl(.035,.035,1.5,mat({color:0x2b2b2b,metalness:.6,roughness:.5}),0,.75,0,8));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05,.06,10,30),
    mat({color:0xc9973f,metalness:.8,roughness:.3}));
  ring.rotation.x=Math.PI/2; chand.add(ring);
  for (let i=0;i<8;i++){
    const a=i/8*Math.PI*2;
    candle(Math.cos(a)*1.05,0,Math.sin(a)*1.05,chand,i===0);
  }
  chand.position.y=4.1; ball.add(chand);
  animated.push({obj:chand,fn:t=>{ if(!reducedMotion) chand.rotation.z=Math.sin(t*.8)*.03; }});
  // tables with cloth, goblets, fruit
  for (const [x,z] of [[-4.2,-2.6],[4.2,-2.6],[-4.4,2.2]]){
    const table = new THREE.Group();
    table.add(cyl(1.05,1.15,.1,mat({color:0xf6ead2,roughness:.85}),0,.92,0,20));
    table.add(cyl(.09,.13,.9,mat({map:TEX.wood,roughness:.9}),0,.45,0,10));
    for (let i=0;i<4;i++){
      const a=i*1.7+x;
      table.add(cyl(.07,.045,.2,mat({color:0xc9973f,metalness:.85,roughness:.25}),
        Math.cos(a)*.62,1.07,Math.sin(a)*.62,10));
      table.add(sph(.11,mat({color:[0xc23b2a,0xe8975a,0x7a9a3f][i%3],roughness:.55}),
        Math.cos(a+1)*.4,1.05,Math.sin(a+1)*.4));
    }
    candle(0,.97,0,table,false);
    table.position.set(x,0,z); ball.add(table);
  }
  ball.position.set(-20,0,-11); scene.add(ball);
  addCollider(-25.9,-11,.55,.55); addCollider(-14.1,-11,.55,.55); addCollider(-20,-16.9,.8,.55);
  banner(-25.5,-5.5,'#8c1d2f',.3); banner(-14.5,-5.5,'#8c1d2f',-.3);
  torch(-24.5,-4.8,2.7,true); torch(-15.5,-4.8,2.7,false);
  addReadable('invitation', signBoard(['CAPULET BALL','Tonight · Masks','All friends welcome']), -13.6,1.75,-6.4,-.6);
  const nurse = makePerson({dress:true,top:0x7a4a5e,skirt:0x5e3a4a,hair:0x5a4a3a,hat:'veil',label:'Nurse'});
  nurse.position.set(-17.2,0,-13.8); nurse.rotation.y=.6; scene.add(nurse); idlePerson(nurse,2,1);
  const dancer1 = makePerson({dress:true,top:0xb5533c,skirt:0x8c1d2f,hair:0x2b1a10,label:null});
  dancer1.position.set(-21.8,0,-9.2); scene.add(dancer1);
  const dancer2 = makePerson({top:0x3d3554,hose:0x2b2b3d,label:null});
  dancer2.position.set(-20.9,0,-9.9); dancer2.rotation.y=Math.PI; scene.add(dancer2);
  animated.push({obj:dancer1,fn:t=>{
    if (reducedMotion) return;
    const a=t*.55;
    dancer1.position.set(-21.35+Math.cos(a)*.55,Math.abs(Math.sin(t*2.2))*.05,-9.55+Math.sin(a)*.55);
    dancer1.rotation.y=-a+2.2;
    dancer2.position.set(-21.35-Math.cos(a)*.55,Math.abs(Math.cos(t*2.2))*.05,-9.55-Math.sin(a)*.55);
    dancer2.rotation.y=-a-.9;
  }});

  /* --- 3. Balcony house + garden --- */
  const house = new THREE.Group();
  const houseWall = mat({map:TEX.plaster('#e9d3ae'),roughness:.92});
  house.add(box(13,9.5,5,houseWall,0,4.75,0));
  house.add(box(13.4,.5,5.4,mat({map:TEX.stone,roughness:.95}),0,.25,0));
  house.add(box(13.5,.35,5.5,mat({map:TEX.stone,roughness:.9}),0,9.6,0));
  const hRoof = new THREE.Mesh(new THREE.ConeGeometry(8.6,2.6,4),mat({map:TEX.roof,roughness:.95}));
  hRoof.rotation.y=Math.PI/4; hRoof.scale.set(1.18,1,.52); hRoof.position.y=11; hRoof.castShadow=true; house.add(hRoof);
  for (const x of [-4.6,-2.3,2.3,4.6]){
    const win = archedWindow(.9,1.6,true); win.position.set(x,7.6,2.54); house.add(win);
    const win2 = archedWindow(.9,1.6,Math.random()>.4); win2.position.set(x,3.4,2.54); house.add(win2);
  }
  // Juliet's tall arched window + balcony with iron railing
  const jWin = archedWindow(1.5,2.7,true); jWin.position.set(0,6.9,2.56); house.add(jWin);
  const balcony = new THREE.Group();
  balcony.add(box(3.1,.22,1.5,mat({map:TEX.stone,roughness:.85}),0,0,0));
  const ironM = mat({color:0x24242c,roughness:.45,metalness:.7});
  for (let i=0;i<=12;i++) balcony.add(cyl(.028,.028,.95,ironM,-1.45+i*.242,.58,.68,6));
  balcony.add(box(3.05,.07,.07,ironM,0,1.06,.68));
  for (const sx of [-1.45,1.45]){
    for (let i=0;i<=5;i++) balcony.add(cyl(.028,.028,.95,ironM,sx,.58,-.68+i*.27,6));
    balcony.add(box(.07,.07,1.42,ironM,sx,1.06,0));
  }
  for (const sx of [-1.1,1.1]){
    const bracket = box(.18,1.1,.18,mat({map:TEX.stone,roughness:.9}),sx,-.62,.35);
    bracket.rotation.x=.5; balcony.add(bracket);
  }
  balcony.position.set(0,5.35,3.2); house.add(balcony);
  // ivy + roses climbing the wall
  const ivyM = mat({color:0x35592f,roughness:1});
  const ivyM2 = mat({color:0x47703c,roughness:1});
  for (let i=0;i<70;i++){
    const side = Math.random()<.5?-1:1;
    const px = side*(1.7+Math.random()*1.5), py=.6+Math.random()*5.6;
    const leaf = sph(.16+Math.random()*.2, Math.random()<.5?ivyM:ivyM2, px,py,2.62);
    leaf.scale.z=.45; house.add(leaf);
    if (Math.random()<.16) house.add(sph(.07,mat({color:0xc23b4a,roughness:.6}),px,py,2.78));
  }
  house.position.set(0,0,-18.2); scene.add(house); addCollider(0,-18.2,6.7,2.8);
  // garden: hedges, rose bushes, bench, lanterns
  const hedgeM = mat({color:0x2e4d2a,roughness:1});
  for (const [x,z,w] of [[-5.6,-11.5,4.6],[5.6,-11.5,4.6],[-6.8,-14.5,.8],[6.8,-14.5,.8]]){
    const hedge = box(w===.8?.8:w,1.05,w===.8?5:.8,hedgeM,x,.52,z); scene.add(hedge);
    addCollider(x,z,(w===.8?.8:w)/2,(w===.8?5:.8)/2);
  }
  for (const [x,z] of [[-3.6,-13.8],[3.6,-13.8],[-4.8,-10.2],[4.8,-10.2]]){
    const bush = sph(.62,ivyM2,x,.55,z); bush.scale.y=.8; scene.add(bush);
    for (let i=0;i<8;i++)
      scene.add(sph(.085,mat({color:0xc23b4a,roughness:.55}),
        x+(Math.random()-.5)*.9,.75+Math.random()*.4,z+(Math.random()-.5)*.9));
  }
  const bench = new THREE.Group();
  bench.add(box(2.1,.12,.6,mat({map:TEX.marble,roughness:.4}),0,.55,0));
  bench.add(box(.3,.55,.55,mat({map:TEX.stone,roughness:.9}),-.85,.28,0));
  bench.add(box(.3,.55,.55,mat({map:TEX.stone,roughness:.9}),.85,.28,0));
  bench.position.set(-3.4,0,-9.6); bench.rotation.y=.4; scene.add(bench); addCollider(-3.4,-9.6,1.1,.45);
  torch(-2.6,-10.6,2.3,true); torch(2.6,-10.6,2.3,false);
  cypress(-6.2,-16.8,1.15); cypress(6.2,-16.8,1.05);
  addReadable('balconyNote', signBoard(['JULIET’S','WORDS','“What’s in a name?”']), 3.1,1.75,-9.2,.45);
  const juliet = makePerson({dress:true,top:0x8c1d2f,skirt:0x6e1423,hair:0x4a2a16,label:'Juliet'});
  juliet.position.set(0,5.46,-14.55); juliet.rotation.y=0; scene.add(juliet);
  animated.push({obj:juliet,fn:t=>{
    if (reducedMotion) return;
    const p=juliet.userData.parts;
    p.armR.rotation.x=-.9+Math.sin(t*1.6)*.25;
    p.head.rotation.y=Math.sin(t*.5)*.3;
  }});
  const romeo = makePerson({top:0x1f4d4a,hose:0x2e3a4a,hair:0x2b1a10,hat:'cap',label:'Romeo'});
  romeo.position.set(-1.6,0,-11.6); romeo.rotation.y=.25; scene.add(romeo); idlePerson(romeo,0,.8);

  /* --- 4. Friar Laurence's cell --- */
  const cell = new THREE.Group();
  cell.add(box(9,6.4,5.5,mat({map:TEX.stone,roughness:.95}),0,3.2,0));
  const cRoof = new THREE.Mesh(new THREE.ConeGeometry(6.4,2.4,4),mat({map:TEX.roof,roughness:.95}));
  cRoof.rotation.y=Math.PI/4; cRoof.scale.set(1.05,1,.68); cRoof.position.y=7.5; cRoof.castShadow=true; cell.add(cRoof);
  // open arched front (loggia): columns + arch
  for (const x of [-3.4,-1.15,1.15,3.4]){
    cell.add(cyl(.26,.3,3.9,marbleM,x,1.95,3.4,14));
    cell.add(box(.66,.34,.66,marbleM,x,4.05,3.4));
  }
  cell.add(box(8.4,.55,.7,mat({map:TEX.stone,roughness:.9}),0,4.45,3.4));
  const cross = new THREE.Group();
  cross.add(box(.14,1.15,.14,mat({map:TEX.wood,roughness:.85}),0,0,0));
  cross.add(box(.72,.14,.14,mat({map:TEX.wood,roughness:.85}),0,.22,0));
  cross.position.set(0,5.6,2.85); cell.add(cross);
  const cellWin = archedWindow(1.1,2.1,true); cellWin.position.set(0,3.1,2.79); cell.add(cellWin);
  for (const x of [-2.9,2.9]){
    const w2 = archedWindow(.8,1.4,true); w2.position.set(x,4.6,2.79); cell.add(w2);
  }
  cell.position.set(18,0,-16.4); scene.add(cell); addCollider(18,-16.4,4.6,3.1);
  // work table: books, herbs, bottles
  const fTable = new THREE.Group();
  fTable.add(box(3.1,.14,1.35,mat({map:TEX.wood,roughness:.9}),0,.95,0));
  for (const [px,pz] of [[-1.4,-.55],[1.4,-.55],[-1.4,.55],[1.4,.55]])
    fTable.add(box(.13,.95,.13,mat({map:TEX.wood,roughness:.9}),px,.48,pz));
  const bookCols=[0x6e1423,0x1f4d4a,0x704214,0x3d3554];
  for (let i=0;i<5;i++){
    const book = box(.34,.09,.48,mat({color:bookCols[i%4],roughness:.8}),-1.15+i*.16,1.07+i*.085,-.25);
    book.rotation.y=(Math.random()-.5)*.4; fTable.add(book);
  }
  for (let i=0;i<4;i++){
    const bottle = cyl(.09,.12,.34,mat({color:[0x3f6e4a,0x7a4a8c,0xb5533c,0x2e5e8c][i],
      roughness:.15,metalness:.1,transparent:true,opacity:.88}),.45+i*.42,1.19,.28,12);
    fTable.add(bottle);
    fTable.add(cyl(.035,.035,.12,mat({color:0xc9a86a,roughness:.8}),.45+i*.42,1.42,.28,8));
  }
  candle(-.2,1.02,.35,fTable,true);
  fTable.position.set(18,0,-11.9); scene.add(fTable); addCollider(18,-11.9,1.7,.85);
  for (const [x,z] of [[14.6,-12.6],[21.4,-12.6],[15.2,-9.8],[20.8,-9.8]]){
    scene.add(cyl(.34,.26,.5,mat({color:0xa85a38,roughness:.9}),x,.25,z,12));
    const herb = sph(.42,ivyM2,x,.78,z); herb.scale.y=.75; scene.add(herb);
  }
  torch(14.2,-10.4,2.5,true); torch(21.8,-10.4,2.5,false);
  addReadable('potionNote', signBoard(['FRIAR’S NOTES','Herbs & potion','Use with care']), 15.1,1.75,-10.9,.55);
  const friar = makePerson({top:0x6b5636,hose:0x5a4630,hair:0x8a8078,beard:true,hat:'hood',label:'Friar Laurence'});
  friar.position.set(16.7,0,-10.7); friar.rotation.y=-.35; scene.add(friar); idlePerson(friar,4,.7);
  // messenger post
  const post = new THREE.Group();
  post.add(cyl(.09,.11,2.5,mat({map:TEX.wood,roughness:.9}),0,1.25,0,10));
  post.add(box(1.5,.34,.1,mat({map:TEX.wood,roughness:.9}),0,2.15,0));
  const postSign = textSprite('To Mantua →',{scale:.8,size:44});
  postSign.position.y=2.15; post.add(postSign);
  post.position.set(23.2,0,-8.6); scene.add(post); addCollider(23.2,-8.6,.35,.35);

  /* --- 5. Duel street + exile gate --- */
  for (const [x,z,ry] of [[25.5,-2.5,-Math.PI/2],[25.5,8.5,-Math.PI/2]]){
    placeBuilding(palazzo(9,8.5,6,{tint:'#dfb98c',wallTex:TEX.brick,floors:3}),x+4.5,z,ry);
  }
  banner(16.8,7.6,'#1f4d4a',.4); banner(23.4,7.6,'#8c1d2f',-.4);
  torch(17,0.2,2.7,true); torch(23.2,0.2,2.7,false);
  addReadable('decree', signBoard(['PRINCE’S DECREE','Romeo is exiled','Leave Verona!']), 16.4,1.75,5.6,.6);
  function swordsman(top,hose,label,x,z,ry,phase){
    const p = makePerson({top,hose,hair:0x241612,label});
    p.position.set(x,0,z); p.rotation.y=ry; scene.add(p);
    const sword = new THREE.Group();
    sword.add(box(.045,1.05,.045,mat({color:0xd9dee6,roughness:.22,metalness:.9}),0,.62,0));
    sword.add(box(.3,.05,.07,mat({color:0xc9973f,roughness:.35,metalness:.75}),0,.1,0));
    sword.add(cyl(.035,.035,.24,mat({color:0x4a2c18,roughness:.8}),0,-.03,0,8));
    sword.position.set(0,-.92,0); sword.rotation.x=2.5;
    p.userData.parts.armR.add(sword);
    animated.push({obj:p,fn:t=>{
      if (reducedMotion) return;
      const pp=p.userData.parts;
      pp.armR.rotation.x=-.7+Math.sin(t*1.9+phase)*.38;
      pp.armL.rotation.x=.3+Math.cos(t*1.9+phase)*.2;
      p.position.y=Math.abs(Math.sin(t*2.4+phase))*.05;
      pp.head.rotation.y=Math.sin(t*.8+phase)*.18;
    }});
    return p;
  }
  swordsman(0x704214,0x3d3554,'Mercutio',18.9,3.1,1.25,0);
  swordsman(0x8c1d2f,0x2b2b3d,'Tybalt',21.3,3.1,-1.25,2.4);
  // exile gate (east arch with doors that open)
  const gate = new THREE.Group();
  const gateM = mat({map:TEX.stone,roughness:.92});
  gate.add(box(1.3,6.4,1.3,gateM,0,3.2,-2.5));
  gate.add(box(1.3,6.4,1.3,gateM,0,3.2,2.5));
  gate.add(box(1.5,1.5,6.4,gateM,0,6.6,0));
  const gateArch = new THREE.Mesh(new THREE.TorusGeometry(1.95,.34,10,22,Math.PI),gateM);
  gateArch.rotation.y=Math.PI/2; gateArch.position.y=4.15; gate.add(gateArch);
  const doorM = mat({map:TEX.wood,roughness:.9});
  const doorL = new THREE.Group(), doorR = new THREE.Group();
  const dl = box(.14,4.1,1.85,doorM,0,2.05,.93); doorL.add(dl);
  const dr = box(.14,4.1,1.85,doorM,0,2.05,-.93); doorR.add(dr);
  doorL.position.set(0,0,-1.88); doorR.position.set(0,0,1.88);
  gate.add(doorL,doorR);
  gate.userData.doors = [doorL,doorR];
  const gateSign = textSprite('Verona Gate',{scale:.85});
  gateSign.position.set(0,7.9,0); gate.add(gateSign);
  gate.position.set(28.6,0,3); scene.add(gate);
  addCollider(28.6,.5,.8,.8); addCollider(28.6,5.5,.8,.8);
  window.__gate = gate;

  /* --- 6. Tomb / crypt --- */
  const tomb = new THREE.Group();
  const tombM = mat({map:TEX.stone,roughness:.94});
  tomb.add(box(10,6.8,6,tombM,0,3.4,0));
  tomb.add(box(10.6,.6,6.6,tombM,0,.3,0));
  const tRoof = new THREE.Mesh(new THREE.ConeGeometry(6.8,2.6,4),mat({color:0x4a4458,roughness:.9}));
  tRoof.rotation.y=Math.PI/4; tRoof.scale.set(1.12,1,.72); tRoof.position.y=8; tRoof.castShadow=true; tomb.add(tRoof);
  // portico columns + pediment
  for (const x of [-3.6,-1.2,1.2,3.6]){
    tomb.add(cyl(.3,.35,4.6,marbleM,x,2.3,-3.9,16));
    tomb.add(box(.78,.36,.78,marbleM,x,4.78,-3.9));
  }
  tomb.add(box(9.4,.6,1.1,tombM,0,5.25,-3.9));
  const ped = new THREE.Mesh(new THREE.ConeGeometry(5.4,1.7,4),tombM);
  ped.rotation.y=Math.PI/4; ped.scale.set(1.25,1,.24); ped.position.set(0,6.35,-3.9); tomb.add(ped);
  // dark doorway with door that opens
  tomb.add(box(2.1,3.6,.3,mat({color:0x14101c,roughness:1}),0,1.8,-3.02));
  const tombDoor = new THREE.Group();
  const td = box(1.85,3.45,.14,mat({color:0x3a3f4a,roughness:.5,metalness:.55}),.93,1.73,0);
  tombDoor.add(td);
  tombDoor.add(sph(.09,mat({color:0xc9973f,metalness:.8,roughness:.3}),1.62,1.7,-.14));
  tombDoor.position.set(-.93,0,-3.22); tomb.add(tombDoor);
  tomb.userData.door = tombDoor;
  const tombGlow = new THREE.PointLight(0xffa64d,0,9,1.7);
  tombGlow.position.set(0,1.6,-3.8); tomb.add(tombGlow);
  tomb.userData.glow = tombGlow;
  for (const x of [-3.1,3.1]){
    const win = archedWindow(.85,1.7,false); win.position.set(x,4.3,-3.04); win.rotation.y=Math.PI; tomb.add(win);
  }
  // statues of the lovers
  for (const [x,dress,top] of [[-4.6,true,0x8c1d2f],[4.6,false,0x1f4d4a]]){
    const statue = makePerson({dress,top:0xd9d2c2,skirt:0xd9d2c2,hose:0xd9d2c2,skin:0xe4ddcc,hair:0xcfc6b2,label:null});
    statue.traverse(o=>{ if (o.isMesh){ o.material = mat({map:TEX.marble,roughness:.38}); }});
    statue.position.set(x,.55,-4.6); statue.rotation.y=Math.PI; tomb.add(statue);
    tomb.add(box(1.15,.55,1.15,tombM,x,.28,-4.6));
  }
  tomb.position.set(19,0,17.6); scene.add(tomb); addCollider(19,17.6,5.2,3.4);
  window.__tomb = tomb;
  // graveyard: crosses, candles, cypresses
  for (const [x,z] of [[13.4,15.8],[14.6,13.6],[24.2,15.6],[23.2,13.4],[12.8,11.8]]){
    const grave = new THREE.Group();
    grave.add(box(.95,.18,1.9,tombM,0,.09,0));
    grave.add(box(.13,.95,.13,tombM,0,.6,-.72));
    grave.add(box(.55,.13,.13,tombM,0,.78,-.72));
    grave.position.set(x,0,z); grave.rotation.y=(Math.random()-.5)*.5; scene.add(grave);
    candle(x+.42,.18,z+.5,scene,false);
  }
  cypress(12.6,16.8,1.25); cypress(25.6,16.8,1.15); cypress(25.8,11.4,1);
  torch(15.8,12.6,2.5,true); torch(22.4,12.6,2.5,false);
  addReadable('tombStone', signBoard(['CAPULET TOMB','Romeo & Juliet','Remember them']), 15.2,1.75,11.2,.55);

  buildSceneMarkers();
  buildObjects();
}
function addReadable(key, board, x,y,z,ry){
  board.position.set(x,y,z); board.rotation.y = ry;
  board.traverse(o=>{ if (o.isMesh){ o.userData.action={type:'read',key}; clickables.push(o); }});
  scene.add(board);
  return board;
}
function buildSceneMarkers(){
  SCENES.forEach((s,i)=>{
    const [x,z] = s.pos;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55,.07,10,40),
      mat({color:s.color,emissive:s.color,emissiveIntensity:.55,roughness:.4}));
    ring.rotation.x = Math.PI/2; ring.position.set(x,.06,z); scene.add(ring);
    const sign = textSprite(`${i+1}. ${s.title}`,{scale:1.05,size:40});
    sign.position.set(x,3.6,z); scene.add(sign);
    const post = cyl(.05,.05,3.1,mat({map:TEX.wood,roughness:.9}),x,1.55,z,8);
    scene.add(post);
    const hit = cyl(1.55,1.55,3.4,new THREE.MeshBasicMaterial({visible:false}),x,1.7,z,12);
    hit.castShadow=false; hit.receiveShadow=false;
    hit.userData.action = {type:'scene', index:i};
    scene.add(hit); clickables.push(hit);
    animated.push({obj:ring,fn:t=>{
      if (!reducedMotion){ const k=1+Math.sin(t*2.4+i)*.045; ring.scale.set(k,k,1); }
    }});
  });
}

/* ---------- movable objects ---------- */
function glowRing(x,z,color=0xffd98f){
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.85,.06,10,36),
    mat({color,emissive:color,emissiveIntensity:1.1,roughness:.35}));
  ring.rotation.x = Math.PI/2; ring.position.set(x,.07,z); scene.add(ring);
  animated.push({obj:ring,fn:t=>{
    if (!reducedMotion){ const k=1+Math.sin(t*3.2+x)*.07; ring.scale.set(k,k,1); }
  }});
  return ring;
}
function registerDraggable(id, group, target, sceneIndex, homeY){
  const proxy = cyl(.85,.85,1.9,new THREE.MeshBasicMaterial({visible:false}),0,.85,0,10);
  proxy.castShadow=false; proxy.receiveShadow=false;
  group.add(proxy);
  group.traverse(o=>{ if (o.isMesh){ o.userData.dragId=id; clickables.push(o); }});
  const ring = glowRing(target.x,target.z);
  const label = textSprite(SCENES[sceneIndex].object.name,{scale:.62,size:42});
  label.position.y = 1.05; group.add(label);
  draggables[id] = {group,target,ring,sceneIndex,homeY,done:false};
  scene.add(group);
}
function buildObjects(){
  const goldM = mat({color:0xd9a84d,roughness:.28,metalness:.85});
  // 1 peace banner -> fountain
  const bannerObj = new THREE.Group();
  bannerObj.add(cyl(.04,.04,2.5,mat({map:TEX.wood,roughness:.9}),0,1.25,0,8));
  const whiteCloth = new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.5,8,8),
    mat({color:0xf8f2e2,roughness:.9,side:THREE.DoubleSide}));
  whiteCloth.position.set(.6,1.65,0); whiteCloth.castShadow=true; bannerObj.add(whiteCloth);
  bannerObj.add(sph(.09,goldM,0,2.56,0));
  bannerObj.position.set(-24.6,0,10.2);
  registerDraggable('banner',bannerObj,new THREE.Vector3(-16.2,0,11),0,0);
  // 2 golden mask -> Romeo at ball (stand near columns)
  const mask = new THREE.Group();
  const maskShape = new THREE.Shape();
  maskShape.moveTo(-.42,.1);
  maskShape.bezierCurveTo(-.42,.42,-.12,.5,0,.34);
  maskShape.bezierCurveTo(.12,.5,.42,.42,.42,.1);
  maskShape.bezierCurveTo(.42,-.22,.16,-.4,0,-.3);
  maskShape.bezierCurveTo(-.16,-.4,-.42,-.22,-.42,.1);
  const maskMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(maskShape,{depth:.07,bevelEnabled:true,bevelSize:.02,bevelThickness:.02}),goldM);
  mask.add(maskMesh);
  for (const sx of [-.19,.19]){
    const eye = sph(.085,mat({color:0x241612,roughness:.5}),sx,.08,.09);
    eye.scale.set(1.35,.62,.4); mask.add(eye);
  }
  for (let i=0;i<5;i++) mask.add(sph(.035,mat({color:0xc23b4a,roughness:.3,metalness:.3}),-.28+i*.14,.34,.09));
  mask.position.set(-23.6,1.15,-8.2); mask.rotation.y=.5;
  registerDraggable('mask',mask,new THREE.Vector3(-16.4,0,-8.6),1,1.15);
  // Romeo stand at ball target (silhouette figure waiting for mask)
  const romeoBall = makePerson({top:0x1f4d4a,hose:0x2e3a4a,hair:0x2b1a10,label:'Romeo'});
  romeoBall.position.set(-16.4,0,-9.6); romeoBall.rotation.y=.3; scene.add(romeoBall); idlePerson(romeoBall,1,.7);
  // 3 red rose -> under balcony
  const rose = new THREE.Group();
  rose.add(cyl(.025,.03,.85,mat({color:0x35592f,roughness:.9}),0,.42,0,8));
  const bloom = sph(.17,mat({color:0xc23b4a,roughness:.55}),0,.95,0); rose.add(bloom);
  for (let i=0;i<6;i++){
    const a=i/6*Math.PI*2;
    const petal = sph(.1,mat({color:0xd94f63,roughness:.55}),Math.cos(a)*.13,.9,Math.sin(a)*.13);
    petal.scale.y=.65; rose.add(petal);
  }
  const leaf = sph(.13,mat({color:0x47703c,roughness:.9}),.14,.45,0); leaf.scale.set(1.4,.35,.7); rose.add(leaf);
  rose.position.set(-4.4,0,-8.4); rose.rotation.z=.25;
  registerDraggable('rose',rose,new THREE.Vector3(0,0,-12.2),2,0);
  // 4 letter -> messenger post
  const letter = new THREE.Group();
  letter.add(box(.78,.05,.55,mat({color:0xf6ead2,roughness:.85}),0,.05,0));
  const flap = box(.78,.03,.3,mat({color:0xead9b8,roughness:.85}),0,.09,-.12);
  flap.rotation.x=.25; letter.add(flap);
  letter.add(cyl(.11,.11,.035,mat({color:0x8c1d2f,roughness:.45}),0,.11,0,16));
  letter.position.set(19.6,1.05,-11.9); letter.rotation.y=.4;
  registerDraggable('letter',letter,new THREE.Vector3(23.2,0,-8.6),3,1.05);
  // 5 key -> exile gate
  const key = new THREE.Group();
  const bow = new THREE.Mesh(new THREE.TorusGeometry(.24,.055,10,24),goldM);
  bow.position.y=.75; key.add(bow);
  key.add(cyl(.05,.05,.85,goldM,0,.28,0,10));
  key.add(box(.3,.09,.07,goldM,.16,-.08,0));
  key.add(box(.22,.09,.07,goldM,.12,-.28,0));
  key.position.set(17.4,.55,6.8); key.rotation.z=.2;
  registerDraggable('key',key,new THREE.Vector3(27.2,0,3),4,.55);
  // 6 candle -> tomb door
  const candleObj = new THREE.Group();
  candleObj.add(cyl(.3,.36,.09,goldM,0,.05,0,16));
  candle(0,.09,0,candleObj,true);
  candleObj.position.set(14.8,0,12.2);
  registerDraggable('candle',candleObj,new THREE.Vector3(19,0,13.4),5,0);
}
function markObjectDone(id, from2d=false){
  const d = draggables[id]; if (!d || d.done) return;
  d.done = true;
  if (from2d){
    d.group.position.set(d.target.x, d.homeY, d.target.z);
  }
  d.ring.material.emissive.set(0x6fbf5a); d.ring.material.color.set(0x6fbf5a);
  if (id==='key' && window.__gate){
    const [dl,dr] = window.__gate.userData.doors;
    animateValue(0,1,1400,v=>{ dl.rotation.y=-v*1.85; dr.rotation.y=v*1.85; });
  }
  if (id==='candle' && window.__tomb){
    const door = window.__tomb.userData.door, glow = window.__tomb.userData.glow;
    animateValue(0,1,1600,v=>{ door.rotation.y=-v*1.7; glow.intensity=v*16; });
  }
}
const tweens = [];
function animateValue(from,to,ms,fn){
  tweens.push({from,to,start:performance.now(),ms,fn});
}

/* ---------- protagonist ---------- */
function buildProtagonist(){
  protagonist = makePerson({dress:true,top:0x2e5e8c,skirt:0x1f4d4a,hair:0x4a2a16,label:'You · student guide',labelScale:.62});
  // satchel + book
  const satchel = box(.42,.5,.18,mat({color:0x8a5a34,roughness:.85}),.48,1.15,.1);
  protagonist.add(satchel);
  const book = box(.34,.46,.09,mat({color:0x6e1423,roughness:.8}),-.42,1.02,.28);
  book.rotation.z=.25; protagonist.add(book);
  protagonist.position.copy(player.pos);
  protagonist.rotation.y = player.angle;
  scene.add(protagonist);
  playerParts = protagonist.userData.parts;
}
function collide(pos){
  pos.x = Math.max(BOUNDS.minX, Math.min(BOUNDS.maxX, pos.x));
  pos.z = Math.max(BOUNDS.minZ, Math.min(BOUNDS.maxZ, pos.z));
  for (const c of colliders){
    const r=.45;
    if (pos.x>c.minX-r && pos.x<c.maxX+r && pos.z>c.minZ-r && pos.z<c.maxZ+r){
      const dxl=pos.x-(c.minX-r), dxr=(c.maxX+r)-pos.x;
      const dzl=pos.z-(c.minZ-r), dzr=(c.maxZ+r)-pos.z;
      const m=Math.min(dxl,dxr,dzl,dzr);
      if (m===dxl) pos.x=c.minX-r; else if (m===dxr) pos.x=c.maxX+r;
      else if (m===dzl) pos.z=c.minZ-r; else pos.z=c.maxZ+r;
    }
  }
}
function angleLerp(a,b,t){
  let d=(b-a)%(Math.PI*2);
  if (d>Math.PI)d-=Math.PI*2; if (d<-Math.PI)d+=Math.PI*2;
  return a+d*t;
}
function updatePlayer(dt,t){
  let mx=0,mz=0;
  const fwd = new THREE.Vector3(-Math.sin(camYaw),0,-Math.cos(camYaw));
  const right = new THREE.Vector3(-fwd.z,0,fwd.x);
  const input = new THREE.Vector3();
  let speedFactor = 1;
  if (joystick.magnitude>0){
    // analog joystick: screen up = away from camera, screen right = camera right
    input.addScaledVector(fwd,-joystick.y).addScaledVector(right,joystick.x);
    speedFactor = joystick.magnitude;
  } else {
    if (keys['w']) input.add(fwd);
    if (keys['s']) input.sub(fwd);
    if (keys['d']) input.add(right);
    if (keys['a']) input.sub(right);
  }
  player.moving = false;
  if (input.lengthSq()>0){
    input.normalize();
    player.walkTarget = null; player.walkScene = -1;
    mx=input.x; mz=input.z; player.moving=true; player.speedFactor=speedFactor;
  } else if (player.walkTarget && !state.guidedPaused){
    const to = player.walkTarget.clone().sub(player.pos); to.y=0;
    const dist = to.length();
    if (dist<.45){
      const arrived = player.walkScene;
      player.walkTarget=null; player.walkScene=-1;
      if (arrived>=0) openScene(arrived);
    } else {
      to.normalize(); mx=to.x; mz=to.z; player.moving=true; player.speedFactor=1;
    }
  }
  if (player.moving){
    const speed = 5.2*(player.speedFactor||1);
    player.pos.x += mx*speed*dt;
    player.pos.z += mz*speed*dt;
    collide(player.pos);
    const targetAngle = Math.atan2(mx,mz);
    player.angle = angleLerp(player.angle,targetAngle,Math.min(1,dt*9));
  }
  protagonist.position.copy(player.pos);
  protagonist.rotation.y = player.angle;
  if (!reducedMotion){
    const swing = player.moving ? Math.sin(t*9)*.5 : Math.sin(t*1.6)*.06;
    protagonist.position.y = player.moving ? Math.abs(Math.sin(t*9))*.07 : Math.sin(t*1.6)*.02;
    if (playerParts.armL) playerParts.armL.rotation.x = swing;
    if (playerParts.armR) playerParts.armR.rotation.x = -swing;
    if (playerParts.head) playerParts.head.rotation.y = player.moving?0:Math.sin(t*.6)*.18;
  }
  // nearest scene prompt
  nearestScene = -1; let best=4.6;
  SCENES.forEach((s,i)=>{
    const d = Math.hypot(player.pos.x-s.pos[0], player.pos.z-s.pos[1]);
    if (d<best){ best=d; nearestScene=i; }
  });
  const prompt = $('#prompt');
  if (nearestScene>=0 && state.mode!=='start'){
    prompt.style.display='block';
    prompt.textContent = `Press E or tap the sign: ${nearestScene+1}. ${SCENES[nearestScene].title}`;
  } else prompt.style.display='none';
}
function applyCamera(dt){
  const target = player.pos.clone().add(new THREE.Vector3(0,1.7,0));
  const desired = new THREE.Vector3(
    target.x + Math.sin(camYaw)*Math.cos(camPitch)*camDist,
    target.y + Math.sin(camPitch)*camDist,
    target.z + Math.cos(camYaw)*Math.cos(camPitch)*camDist);
  desired.y = Math.max(1.6, desired.y);
  if (dt===0) camera.position.copy(desired);
  else camera.position.lerp(desired, Math.min(1,dt*5));
  camera.lookAt(target);
}

/* ---------- virtual analog joystick (bottom left) ---------- */
function bindJoystick(){
  const joy = $('#joystick'), base = $('#joystickBase'), knob = $('#joystickKnob');
  if (!joy || joy.dataset.bound) return;
  joy.dataset.bound = '1';
  const DEAD = 0.12;
  function setFromEvent(e){
    const r = base.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    const maxR = r.width/2 - 24; // knob centre travel; knob stays mostly inside the base
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const dist = Math.hypot(dx,dy);
    if (dist > maxR){ dx *= maxR/dist; dy *= maxR/dist; }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    const nx = dx/maxR, ny = dy/maxR;
    const mag = Math.min(1, Math.hypot(nx,ny));
    if (mag < DEAD){ joystick.x=0; joystick.y=0; joystick.magnitude=0; }
    else {
      const scaled = (mag-DEAD)/(1-DEAD);       // 0..1 past the dead zone
      joystick.x = nx/mag*scaled;
      joystick.y = ny/mag*scaled;
      joystick.magnitude = scaled;
    }
  }
  joy.addEventListener('pointerdown', e=>{
    e.preventDefault(); e.stopPropagation();
    joystick.active = true; joystick.pointerId = e.pointerId;
    joy.classList.add('active');
    try{ joy.setPointerCapture(e.pointerId); }catch(_){ /* synthetic pointer */ }
    setFromEvent(e);
  });
  joy.addEventListener('pointermove', e=>{
    if (!joystick.active || e.pointerId !== joystick.pointerId) return;
    e.preventDefault(); e.stopPropagation();
    setFromEvent(e);
  });
  const end = e=>{
    if (e.pointerId !== joystick.pointerId) return;
    e.preventDefault(); e.stopPropagation();
    resetJoystick();
  };
  joy.addEventListener('pointerup', end);
  joy.addEventListener('pointercancel', end);
  joy.addEventListener('lostpointercapture', ()=>{ if (joystick.active) resetJoystick(); });
  joy.addEventListener('contextmenu', e=>e.preventDefault());
}

/* ---------- pointer interaction: orbit, click, drag objects ---------- */
function bindControls(){
  const el = renderer.domElement;
  const ray = new THREE.Raycaster();
  const pointers = new Map();
  let dragObj = null, downAt=null, downPos=null, pinchDist=0, moved=false;
  function pick(e){
    const r = el.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,
                                  -((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(ndc,camera);
    const hits = ray.intersectObjects(clickables,false);
    if (!hits.length) return null;
    return hits.find(h=>h.object.userData.dragId) || hits[0];
  }
  function groundPoint(e,y){
    const r = el.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,
                                  -((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(ndc,camera);
    const plane = new THREE.Plane(new THREE.Vector3(0,1,0),-y);
    const out = new THREE.Vector3();
    return ray.ray.intersectPlane(plane,out)?out:null;
  }
  el.addEventListener('pointerdown',e=>{
    try{ el.setPointerCapture(e.pointerId); }catch(_){ /* synthetic pointer */ }
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    downAt=performance.now(); downPos={x:e.clientX,y:e.clientY}; moved=false;
    if (pointers.size===2){
      const [a,b]=[...pointers.values()];
      pinchDist=Math.hypot(a.x-b.x,a.y-b.y);
      dragObj=null;
      return;
    }
    const hit = pick(e);
    if (hit && hit.object.userData.dragId){
      const d = draggables[hit.object.userData.dragId];
      if (d && !d.done){
        dragObj = d;
        toast(`Drag the ${SCENES[d.sceneIndex].object.name} to the glowing ring.`);
      }
    }
  });
  el.addEventListener('pointermove',e=>{
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const dx=e.clientX-prev.x, dy=e.clientY-prev.y;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if (downPos && Math.hypot(e.clientX-downPos.x,e.clientY-downPos.y)>6) moved=true;
    if (pointers.size===2){
      const [a,b]=[...pointers.values()];
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if (pinchDist>0) camDist=Math.max(6,Math.min(24,camDist*pinchDist/d));
      pinchDist=d; return;
    }
    if (dragObj){
      const p = groundPoint(e,dragObj.homeY);
      if (p){
        p.x=Math.max(BOUNDS.minX,Math.min(BOUNDS.maxX,p.x));
        p.z=Math.max(BOUNDS.minZ,Math.min(BOUNDS.maxZ,p.z));
        dragObj.group.position.set(p.x,dragObj.homeY,p.z);
      }
      return;
    }
    if (e.buttons>0 && moved){
      camYaw -= dx*.0055;
      camPitch = Math.max(.12,Math.min(1.15,camPitch+dy*.004));
    }
  });
  function endPointer(e){
    pointers.delete(e.pointerId);
    if (dragObj){
      const d=dragObj; dragObj=null;
      const dist=Math.hypot(d.group.position.x-d.target.x,d.group.position.z-d.target.z);
      if (dist<1.9){
        d.group.position.set(d.target.x,d.homeY,d.target.z);
        completeObject(SCENES[d.sceneIndex]);
      } else {
        toast(`Not there yet — drag the ${SCENES[d.sceneIndex].object.name} into the glowing ring.`);
      }
      return;
    }
    if (!moved && performance.now()-downAt<450){
      const hit=pick(e);
      if (hit && hit.object.userData.action){
        const a=hit.object.userData.action;
        if (a.type==='scene') openScene(a.index);
        if (a.type==='read') openReader(a.key);
      }
    }
  }
  el.addEventListener('pointerup',endPointer);
  el.addEventListener('pointercancel',endPointer);
  el.addEventListener('wheel',e=>{
    e.preventDefault();
    camDist=Math.max(6,Math.min(24,camDist*(e.deltaY>0?1.09:.92)));
  },{passive:false});
  addEventListener('keydown',e=>{
    keys[e.key.toLowerCase()]=true;
    if ((e.key==='e'||e.key==='E') && nearestScene>=0) openScene(nearestScene);
  });
  addEventListener('keyup',e=>{ keys[e.key.toLowerCase()]=false; });
  bindJoystick();
  addEventListener('resize',onResize);
}
function onResize(){
  if (!renderer) return;
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
}
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.05), t=clock.elapsedTime;
  updatePlayer(dt,t);
  applyCamera(dt);
  for (const a of animated) a.fn(t);
  const now=performance.now();
  for (let i=tweens.length-1;i>=0;i--){
    const tw=tweens[i], k=Math.min(1,(now-tw.start)/tw.ms);
    tw.fn(tw.from+(tw.to-tw.from)*(k*k*(3-2*k)));
    if (k>=1) tweens.splice(i,1);
  }
  renderer.render(scene,camera);
}
function init3D(){
  if (initPromise) return initPromise;
  initPromise = (async()=>{
    makeTextures();
    renderer = new THREE.WebGLRenderer({antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
    renderer.setSize(innerWidth,innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    $('#scene').appendChild(renderer.domElement);
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,320);
    clock = new THREE.Clock();
    buildWorld();
    buildProtagonist();
    bindControls();
    // restore objects already completed in 2D
    state.objects.forEach(id=>markObjectDone(id,true));
    applyCamera(0);
    inited = true;
    animate();
    window.__rj3d = {
      state, player, draggables, SCENES, joystick,
      walkToScene(i){
        const s=SCENES[i];
        if (reducedMotion){
          player.pos.set(s.view[0],0,s.view[1]); collide(player.pos);
          openScene(i); return;
        }
        player.walkTarget=new THREE.Vector3(s.view[0],0,s.view[1]);
        player.walkScene=i;
      },
      setGuidedPaused(p){ state.guidedPaused=p; },
      cancelWalk(){ player.walkTarget=null; player.walkScene=-1; },
      markObjectDone,
      teleport(x,z,yaw){ player.pos.set(x,0,z); if(yaw!==undefined)camYaw=yaw; applyCamera(0); },
      setCamera(yaw,pitch,dist){ if(yaw!==undefined)camYaw=yaw; if(pitch!==undefined)camPitch=pitch; if(dist!==undefined)camDist=dist; applyCamera(0); },
      projectObject(id){
        const d=draggables[id]; if(!d) return null;
        const v=d.group.position.clone(); v.y+=.7; v.project(camera);
        return {x:(v.x*.5+.5)*innerWidth, y:(-v.y*.5+.5)*innerHeight};
      },
      projectTarget(id){
        const d=draggables[id]; if(!d) return null;
        const v=d.target.clone(); v.y+=.4; v.project(camera);
        return {x:(v.x*.5+.5)*innerWidth, y:(-v.y*.5+.5)*innerHeight};
      },
      projectScene(i){
        const s=SCENES[i];
        const v=new THREE.Vector3(s.pos[0],2.2,s.pos[1]); v.project(camera);
        return {x:(v.x*.5+.5)*innerWidth, y:(-v.y*.5+.5)*innerHeight};
      }
    };
    if (pendingGuided>=0){ const g=pendingGuided; pendingGuided=-1; guidedGo(g); }
    if (pendingScene>=0){ const s=pendingScene; pendingScene=-1;
      player.pos.set(SCENES[s].view[0],0,SCENES[s].view[1]); collide(player.pos);
      camYaw = Math.atan2(player.pos.x-SCENES[s].pos[0], player.pos.z-SCENES[s].pos[1]);
      applyCamera(0); openScene(s);
    }
  })();
  return initPromise;
}
let pendingScene = -1;

/* deep links: ?mode=guided | ?mode=2d | ?mode=free&scene=2 (scene is 1-based) */
(function deepLink(){
  const q = new URLSearchParams(location.search);
  const mode = q.get('mode');
  if (mode==='2d'){ show2D(); return; }
  if (mode==='guided'){ enter3D('guided'); guidedGo(0); return; }
  if (mode==='free'){
    const s = parseInt(q.get('scene')||'0',10);
    if (s>=1 && s<=6) pendingScene = s-1;
    enter3D('free');
  }
})();
