/* SCOUTVENTURE core: helpers, icons, sound, data store, scoring, badges, shell and player views */
var $=function(s,r){return (r||document).querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rid(p){return (p||'')+Math.random().toString(36).slice(2,9)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a,n){return shuffle(a).slice(0,n)}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function monthKey(d){d=d||today();return 'm'+d.slice(0,7).replace('-','_')}
function monthName(k){var p=k.slice(1).split('_');return new Date(+p[0],+p[1]-1,1).toLocaleString(undefined,{month:'long',year:'numeric'})}
function skey(s){return String(s).replace(/[^A-Za-z0-9_]/g,'_')}
function clone(o){return JSON.parse(JSON.stringify(o||{}))}
function seeded(seed){var h=1779033703^seed.length;for(var i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19}return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return ((h^=h>>>16)>>>0)/4294967296}}
async function hash(s){try{var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('sv:'+s));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}catch(e){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return 'x'+h}}
function pin4(){return String(Math.floor(1000+Math.random()*9000))}

/* ---------- icons ---------- */
var ICONS={
 tent:'M3 20 12 4l9 16zM12 4v16M9 20l3-6 3 6',compass:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M15.5 8.5l-2.1 4.9-4.9 2.1 2.1-4.9z',
 flame:'M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3-1-5 0-7z',knot:'M4 8c4 0 6 8 10 8s6-4 6-6-2-3-4-1-4 8-8 8-4-3-4-5 2-4 4-4',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7',radio:'M4 10h16v10H4zM8 10l8-6M7.5 15h1M13 15h4',
 mountain:'M2 20 9 7l4 6 3-4 6 11z',people:'M6 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 20c0-4 3-6 7-6s7 2 7 6M15 6a3 3 0 1 1 2 5.5M17 14c3 .5 5 2.5 5 6',
 bolt:'M13 2 4 14h7l-1 8 9-12h-7z',bulb:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
 flag:'M5 21V4M5 4h11l-2 4 2 4H5',key:'M3 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M11 12h10M17 12v3M20 12v2',
 shield:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 trophy:'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
 clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 7v5l3 2',target:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
 lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',heart:'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
 home:'M3 11 12 3l9 8M5 9v12h14V9',play:'M7 4l13 8-13 8z',wheel:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4',
 shuffle:'M3 6h4l10 12h4M3 18h4l3-3.5M14 9.5 17 6h4M19 4l2 2-2 2M19 16l2 2-2 2',sound:'M4 9h4l5-5v16l-5-5H4zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14',
 mute:'M4 9h4l5-5v16l-5-5H4zM17 9l5 6M22 9l-5 6',user:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21c0-4 4-7 8-7s8 3 8 7',
 plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6 6 18',check:'M4 12l5 5L20 6',edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',trash:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
 qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM6 6h1M17 6h1M6 17h1',
 eagle:'M2 10c4 0 6-3 10-3s6 3 10 3c-3 1-5 3-6 6l-4 4-4-4c-1-3-3-5-6-6z',wolf:'M5 3l3 5h8l3-5v9l-7 9-7-9zM9.5 12h.01M14.5 12h.01',
 owl:'M6 4l2 3h8l2-3v10a6 6 0 0 1-12 0zM8 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0',fox:'M3 4l5 6h8l5-6-2 9-7 8-7-8zM9 13h.01M15 13h.01',
 leaf:'M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7',moon:'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z',sema:'M12 4v8M12 12l-6 6M12 12l6-6M18 6h3v3h-3M6 18H3v-3h3',
 hand:'M7 12V5a1.5 1.5 0 0 1 3 0v6M10 11V3.5a1.5 1.5 0 0 1 3 0V11M13 11V5a1.5 1.5 0 0 1 3 0v7M16 12V8a1.5 1.5 0 0 1 3 0v6c0 4-3 7-7 7s-6-2-7-5l-2-4a1.5 1.5 0 0 1 2.5-1.5L7 12',
 gear:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
 chart:'M4 20V10M10 20V4M16 20v-7M2 20h20',door:'M6 21V3h12v18M6 21h12M14 12h.01',back:'M15 5l-7 7 7 7'
};
function ic(n,cls){return '<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(ICONS[n]||ICONS.star)+'"/></svg>'}
var AV_ICONS=['tent','compass','flame','mountain','star','eagle','wolf','owl','fox','leaf','moon','bolt'];
var AV_COLS=['#2c6a3c','#1f6f8b','#c9462a','#d99a22','#6b4fa0','#8a5a2b','#2f7a6a','#b8322a'];
function avatar(p,big){var a=(p&&p.av)||{i:'tent',c:'#2c6a3c'};return '<span class="av'+(big?' big':'')+'" style="background:'+esc(a.c)+'">'+ic(a.i)+'</span>'}

/* ---------- sound ---------- */
var AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume().catch(function(){});return AC}
function tone(f,d,type,v,when){if(!S.sound)return;var a=ac();if(!a)return;var t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.15,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}
var SFX={click:function(){tone(700,.05,'triangle',.06)},ok:function(){tone(660,.12,'triangle');tone(990,.2,'triangle',.15,.1)},no:function(){tone(196,.3,'sawtooth',.07)},
 badge:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.3,'triangle',.15,i*.12)})},win:function(){[392,523,659,784,659,784].forEach(function(f,i){tone(f,.22,'square',.06,i*.11)})},
 tick:function(){tone(1200,.03,'square',.03)},go:function(){tone(880,.15,'square',.08)}};
function playMorse(word){var a=ac();if(!a||!S.sound)return;var u=.085,t=0;word.split('').forEach(function(ch){var m=MORSE[ch];if(!m){t+=u*7;return}m.split('').forEach(function(s){var d=s==='.'?u:u*3;tone(650,d,'sine',.18,t);t+=d+u});t+=u*2})}

/* ---------- state & data store ---------- */
var COLS=['players','patrols','quizzes','badgesdef','seasons','config','comp','compkey','answers','admins'];
var S={mode:null,db:null,user:null,uid:null,me:null,admin:false,c:{},sound:true,route:'home',tab:{},loaded:{},asLeader:false};
COLS.forEach(function(c){S.c[c]={}});
var wq={};
function me(){return S.me?S.c.players[S.me]:null}
function cfg(){return S.c.config.main||{season:'Season 1',seasonNo:1}}
function role(){var p=me();if(S.mode==='live'&&S.admin&&S.me===S.uid)return 'leader';return (p&&p.role)||'scout'}
function isLeader(){return role()==='leader'}
function put(col,id,data){data=JSON.parse(JSON.stringify(data));data.id=id;S.c[col][id]=data;schedule();if(S.mode==='demo'){saveDemo();return Promise.resolve(true)}
 var k=col+'/'+id;var w=wq[k]=wq[k]||{busy:false,next:null};w.next=data;return flush(k)}
async function flush(k){var w=wq[k];if(w.busy)return true;var ok=true;while(w.next){var d=w.next;w.next=null;w.busy=true;try{await S.db.doc(k).set(d)}catch(e){ok=false;toast('Not saved: '+((e&&e.message)||'no permission to write'),'err')}w.busy=false}return ok}
function del(col,id){delete S.c[col][id];schedule();if(S.mode==='demo'){saveDemo();return Promise.resolve(true)}return S.db.doc(col+'/'+id).delete().then(function(){return true},function(e){toast('Not deleted: '+((e&&e.message)||e),'err');return false})}
function subCompkey(){S.compkeySub=true;listen('compkey')}
function subscribe(){COLS.forEach(function(col){if(col!=='compkey')listen(col)})}
function listen(col){(function(){try{S.db.collection(col).onSnapshot(function(snap){var m={};snap.docs.forEach(function(d){var v=d.data();var id=(v&&v.id)||d.id;var w=wq[col+'/'+id];m[id]=(w&&(w.busy||w.next))?S.c[col][id]:v});
  Object.keys(wq).forEach(function(k){var p=k.split('/');if(p[0]===col&&(wq[k].busy||wq[k].next)&&!m[p[1]]&&S.c[col][p[1]])m[p[1]]=S.c[col][p[1]]});
  S.c[col]=m;S.loaded[col]=true;if(col==='config'||col==='admins')computeAdmin();schedule()},function(e){S.loaded[col]=true;if(col==='compkey'){S.compkeySub=false;setTimeout(computeAdmin,3000)}else console.warn(col,e)})}catch(e){S.loaded[col]=true}})()}
function saveDemo(){try{localStorage.setItem('sv_demo2',JSON.stringify({c:S.c,me:S.me}))}catch(e){}}
var rq=0;function schedule(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;render()})}

/* ---------- scoring ---------- */
var LV=['Tenderfoot','Trailblazer','Pathfinder','Ranger','Pioneer','Explorer','Voyager','Summit Seeker','Legend'];
function level(p){var x=(p&&p.lifetime)||0;var l=Math.floor(Math.sqrt(x/40))+1;var lo=(l-1)*(l-1)*40,hi=l*l*40;return {l:l,t:LV[Math.min(l-1,LV.length-1)],pct:Math.round((x-lo)/(hi-lo)*100),next:hi-x}}
function addPts(n,pts){n.points=(n.points||0)+pts;n.lifetime=Math.max(0,(n.lifetime||0)+pts);n.months=n.months||{};var k=monthKey();n.months[k]=(n.months[k]||0)+pts}
/* answer(): records a stat, and awards points only the first time this key is earned (duplicate protection) */
function answer(o){var p=me();var res={pts:0,dup:false,badges:[]};if(!p)return res;var n=clone(p);n.stats=n.stats||{};var c=o.cat||'misc';var st=n.stats[c]=n.stats[c]||{a:0,c:0};st.a++;if(o.ok)st.c++;
 if(o.ok&&o.key){var k=skey(o.key);n.done=n.done||{};if(n.done[k]!=null)res.dup=true;else{n.done[k]=o.pts;addPts(n,o.pts);res.pts=o.pts;if(o.tag){n.cnt=n.cnt||{};n.cnt[o.tag]=(n.cnt[o.tag]||0)+1}}}
 res.badges=checkBadges(n);n.last=Date.now();put('players',n.id,n);res.badges.forEach(badgeToast);return res}
function award(key,pts,tag,cat){return answer({ok:true,key:key,pts:pts,tag:tag,cat:cat||'bonus'})}
function awardTo(pid,key,pts,tag,note){var p=S.c.players[pid];if(!p)return false;var n=clone(p);var k=skey(key);n.done=n.done||{};if(n.done[k]!=null)return false;n.done[k]=pts;addPts(n,pts);if(tag){n.cnt=n.cnt||{};n.cnt[tag]=(n.cnt[tag]||0)+1}checkBadges(n);n.log=(n.log||[]).slice(-19);if(note)n.log.push({t:Date.now(),n:note,p:pts});put('players',pid,n);return true}
var BADGES=[
 {id:'morse',n:'Morse Master',i:'radio',c:'#c9462a',d:'Decode 5 different Morse messages',tag:'morse',need:5},
 {id:'nav',n:'Navigation Expert',i:'compass',c:'#2c6a3c',d:'Solve 6 compass and navigation challenges',tag:'compass',need:6},
 {id:'fa',n:'First Aid Hero',i:'cross',c:'#b8322a',d:'Answer 8 first aid questions correctly',tag:'fa',need:8},
 {id:'knot',n:'Knot Master',i:'knot',c:'#8a5a2b',d:'Match all 10 knots to their uses',tag:'knot',need:10},
 {id:'hist',n:'Scout Historian',i:'book',c:'#6b4fa0',d:'Answer 10 history, founder, law and tradition questions',tag:'hist',need:10},
 {id:'team',n:'Team Player',i:'people',c:'#1f6f8b',d:'Earn 3 teamwork bonuses with your patrol',tag:'team',need:3},
 {id:'lead',n:'Leadership Award',i:'shield',c:'#c98a12',d:'Given by your Scout Leader for real leadership',manual:true},
 {id:'adv',n:'Adventure Seeker',i:'map',c:'#2f7a6a',d:'Complete 3 story missions',tag:'mission',need:3},
 {id:'comms',n:'Communication Expert',i:'flag',c:'#3a5fa8',d:'Read 5 semaphore and 5 radio signals',multi:[['sema',5],['radio',5]]},
 {id:'mind',n:'Sharp Mind',i:'bulb',c:'#a8662a',d:'Solve 8 riddles, logic, code or pattern puzzles',tag:'mind',need:8},
 {id:'reflex',n:'Lightning Reflexes',i:'bolt',c:'#b07a10',d:'Hit the top score in a physical challenge',tag:'reflex',need:1},
 {id:'daily',n:'Daily Trailblazer',i:'flame',c:'#d05a1f',d:'Complete 3 daily missions',tag:'daily',need:3}
];
function bprog(p,b){var c=(p&&p.cnt)||{};if(b.multi){var h=0,n=0;b.multi.forEach(function(m){h+=Math.min(c[m[0]]||0,m[1]);n+=m[1]});return [h,n]}if(b.manual)return [p&&p.badges&&p.badges[b.id]?1:0,1];return [Math.min(c[b.tag]||0,b.need),b.need]}
function checkBadges(n){var out=[];n.badges=n.badges||{};BADGES.forEach(function(b){if(b.manual||n.badges[b.id])return;var g=bprog(n,b);if(g[0]>=g[1]){n.badges[b.id]=Date.now();out.push(b)}});return out}
function allBadges(){return BADGES.concat(Object.values(S.c.badgesdef).map(function(b){return {id:'c_'+b.id,n:b.n,i:b.i,c:b.c,d:b.d,manual:true,custom:true}}))}
function badgeCount(p){return Object.keys((p&&p.badges)||{}).length}
function patrolPts(pt){return players().filter(function(p){return p.patrol===pt.id}).reduce(function(s,p){return s+(p.points||0)},0)+(pt.bonus||0)}
function players(){return Object.values(S.c.players).filter(function(p){return p&&p.name})}
function patrols(){return Object.values(S.c.patrols).filter(function(p){return p&&p.name})}
function rankedPlayers(f){f=f||function(p){return p.points||0};return players().map(function(p){return {p:p,v:f(p)}}).sort(function(a,b){return b.v-a.v||String(a.p.name).localeCompare(b.p.name)})}
function rankedPatrols(){return patrols().map(function(t){return {t:t,v:patrolPts(t)}}).sort(function(a,b){return b.v-a.v})}
function myRank(){var r=rankedPlayers();for(var i=0;i<r.length;i++)if(r[i].p.id===S.me)return i+1;return '-'}
function patrolOf(p){return p&&p.patrol?S.c.patrols[p.patrol]:null}

/* ---------- toasts, modal ---------- */
function toast(msg,kind,extra){var t=document.createElement('div');t.className='toast'+(kind==='err'?' err':'');t.innerHTML=(extra||'')+'<span></span>';t.lastChild.textContent=msg;$('#toasts').appendChild(t);setTimeout(function(){t.style.transition='opacity .4s';t.style.opacity='0';setTimeout(function(){t.remove()},400)},kind==='badge'?5000:3200)}
function badgeToast(b){SFX.badge();toast('Badge unlocked: '+b.n+'!','badge','<span class="disc" style="background:'+esc(b.c)+'">'+ic(b.i)+'</span>');confetti()}
function floatPts(n,x,y){if(!n)return;var f=document.createElement('div');f.className='float';f.textContent='+'+n;f.style.left=(x||innerWidth/2)+'px';f.style.top=(y||innerHeight/2)+'px';document.body.appendChild(f);setTimeout(function(){f.remove()},1000)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;z-index:95;pointer-events:none';cv.width=innerWidth;cv.height=innerHeight;document.body.appendChild(cv);var x=cv.getContext('2d'),ps=[],cols=['#f6cf62','#e3aa2f','#5f9a4f','#efe4cc','#e8673a'];for(var i=0;i<120;i++)ps.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12-2,c:rnd(cols),s:4+Math.random()*6,r:Math.random()*6});var f=0;(function loop(){x.clearRect(0,0,cv.width,cv.height);ps.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});if(++f<110)requestAnimationFrame(loop);else cv.remove()})()}
function openModal(h){$('#mbox').innerHTML=h;$('#modal').classList.add('open');var f=$('#mbox input,#mbox button');if(f)f.focus()}
function closeModal(){$('#modal').classList.remove('open');$('#mbox').innerHTML=''}
var askCb=null;function ask(text,ok,danger){return new Promise(function(res){askCb=res;openModal('<h3>'+esc(text)+'</h3><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn ghost" data-act="askno">Cancel</button><button class="btn'+(danger?' red':'')+'" data-act="askyes">'+esc(ok||'OK')+'</button></div>')})}

/* ---------- actions (event delegation) ---------- */
var ACT={};
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var f=ACT[b.dataset.act];if(!f)return;e.preventDefault();if(b.dataset.act!=='opt')SFX.click();f(b.dataset.arg,b,e)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('#modal').classList.contains('open'))closeModal()}});
$('#modal').addEventListener('click',function(e){if(e.target.id==='modal')closeModal()});
ACT.askyes=function(){closeModal();if(askCb)askCb(true);askCb=null};
ACT.askno=function(){closeModal();if(askCb)askCb(false);askCb=null};
ACT.close=closeModal;
ACT.go=function(r){location.hash=r};
ACT.sound=function(){S.sound=!S.sound;try{localStorage.setItem('sv_sound',S.sound?'1':'0')}catch(e){}render()};
ACT.tab=function(a){var p=a.split(':');S.tab[p[0]]=p[1];render()};

/* ---------- scene art ---------- */
function scene(){var st='';var r=seeded('stars');for(var i=0;i<60;i++)st+='<circle class="'+(i%3?'':'tw')+'" style="animation-delay:'+(r()*3).toFixed(2)+'s" cx="'+(r()*1000).toFixed(0)+'" cy="'+(r()*200).toFixed(0)+'" r="'+(r()*1.6+.4).toFixed(1)+'" fill="#fdf3d0"/>';
 var tr='';[[560,300,1],[600,315,.8],[880,290,1.2],[930,320,.9],[980,300,1],[60,330,.8]].forEach(function(t){tr+='<use href="#pine" transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')"/>'});
 return '<svg class="scene" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07140d"/><stop offset="1" stop-color="#1b4a2c"/></linearGradient><radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6a23a" stop-opacity=".55"/><stop offset="1" stop-color="#f6a23a" stop-opacity="0"/></radialGradient><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#07140d" stop-opacity=".92"/><stop offset=".55" stop-color="#07140d" stop-opacity=".2"/><stop offset="1" stop-color="#07140d" stop-opacity="0"/></linearGradient><g id="pine"><path d="M0-90 30-30H14L38 10H-38L-14-30H-30z" fill="#0f2c1a"/><path d="M0-90 30-30H14L38 10H6z" fill="#173d24"/><rect x="-4" y="10" width="8" height="14" fill="#3b2a1a"/></g></defs>'+
 '<rect width="1000" height="400" fill="url(#sky)"/>'+st+'<circle cx="820" cy="70" r="30" fill="#f4ecd8"/><circle cx="808" cy="62" r="30" fill="#0b1c12" opacity=".0"/>'+
 '<path d="M0 260 140 150 250 230 380 110 520 240 640 140 780 230 900 120 1000 200V400H0z" fill="#16372a"/><path d="M380 110 420 140 395 145 410 160 380 150 350 165 360 140 340 140z" fill="#dfe8d8" opacity=".6"/><path d="M900 120 935 150 915 150 925 165 900 155 875 168 885 148 865 150z" fill="#dfe8d8" opacity=".5"/>'+
 '<path d="M0 300 200 230 330 290 480 220 620 300 800 240 1000 290V400H0z" fill="#12301f"/>'+tr+
 '<path d="M0 340 Q500 300 1000 340V400H0z" fill="#0d2217"/>'+
 '<circle cx="740" cy="330" r="120" fill="url(#glow)"/>'+
 '<path d="M620 340 690 240 760 340z" fill="#efe4cc"/><path d="M690 240 760 340H700z" fill="#cbb98f"/><path d="M690 340 690 290 705 340z" fill="#3b2a1a"/><path d="M690 240 680 228M690 240 700 228" stroke="#8a6a3a" stroke-width="4"/>'+
 '<g transform="translate(790 345)"><rect x="-30" y="-4" width="60" height="9" rx="4" fill="#5a3a22" transform="rotate(15)"/><rect x="-30" y="-4" width="60" height="9" rx="4" fill="#6b452a" transform="rotate(-15)"/><path class="flick" d="M-18 0C-22-20-6-30-4-52 4-36 22-26 16 0z" fill="#e8673a"/><path class="flick b" d="M-9 0C-12-14-2-20 0-34 5-22 13-14 9 0z" fill="#f6cf62"/></g>'+
 '<g transform="translate(130 330)" opacity=".85"><circle r="26" fill="none" stroke="#e3aa2f" stroke-width="3"/><path d="M0-20 6 0 0 20-6 0z" fill="#e3aa2f"/><path d="M0-20 6 0H-6z" fill="#e8673a"/></g>'+
 '<rect width="1000" height="400" fill="url(#fade)"/></svg>'}
function logoSvg(){return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#1d4a2c" stroke="#e3aa2f" stroke-width="2.5" stroke-dasharray="3 2"/><path d="M20 6 25 20 20 34 15 20z" fill="#efe4cc"/><path d="M20 6 25 20H15z" fill="#e3aa2f"/><circle cx="20" cy="20" r="2.5" fill="#1d4a2c"/></svg>'}

/* ---------- shell ---------- */
var NAV=[['home','Home','home'],['play','Play','compass'],['missions','Missions','map'],['compete','Live','bolt'],['patrols','Patrols','people'],['ranks','Ranks','trophy'],['leader','Leader HQ','shield']];
function shell(){var p=me();var c=cfg();var live=S.c.comp.live&&S.c.comp.live.phase&&S.c.comp.live.phase!=='ended';
 return (S.mode==='demo'?'<div class="demo">Demo mode with sample patrols — nothing here is saved to your troop. <a href="#" data-act="exitdemo">Leave demo</a></div>':'')+
 '<header class="top"><a class="logo" href="#home">'+logoSvg()+'<span>SCOUT<b>VENTURE</b></span></a><span class="sp"></span>'+
 '<span class="chip hide-sm" title="Current season">'+ic('leaf')+esc(c.season||'Season 1')+'</span>'+
 '<span class="chip gold" title="Your season points">'+ic('star')+'<span id="mypts">'+((p&&p.points)||0)+'</span></span>'+
 '<button class="iconbtn" data-act="sound" aria-label="'+(S.sound?'Mute sounds':'Turn sounds on')+'">'+ic(S.sound?'sound':'mute')+'</button>'+
 '<a href="#profile" aria-label="My profile" style="text-decoration:none">'+avatar(p)+'</a></header>'+
 '<div class="layout"><nav class="nav" aria-label="Main">'+NAV.map(function(n){return '<a href="#'+n[0]+'" class="'+(S.route===n[0]?'on ':'')+(n[0]==='leader'?'lead':'')+'">'+ic(n[2])+'<span>'+n[1]+(n[0]==='compete'&&live?' •':'')+'</span></a>'}).join('')+'</nav>'+
 '<main id="view"></main></div>'}
var VIEWS={};
var lastRoute=null;
function render(){if(!S.mode||!S.me)return;if(!me()){if(S.mode==='live'&&S.me===S.uid&&!S.deleting&&S.loaded.players)renderOnboard();return}
 var v=$('#view');var a=document.activeElement;if(v&&a&&v.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&lastRoute===S.route){S.pendingRender=true;return}
 document.body.classList.toggle('isadmin',isLeader());
 var sy=scrollY;$('#app').innerHTML=shell();var f=VIEWS[S.route]||VIEWS.home;$('#view').innerHTML='<div class="'+(lastRoute!==S.route?'view':'')+'">'+f()+'</div>';
 if(lastRoute===S.route)scrollTo(0,sy);else scrollTo(0,0);lastRoute=S.route;if(VIEWS[S.route+'After'])VIEWS[S.route+'After']()}
document.addEventListener('focusout',function(){setTimeout(function(){if(S.pendingRender&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))){S.pendingRender=false;render()}},250)});
function route(){var h=(location.hash||'#home').slice(1);var m=h.match(/^join-(\d{4})$/);if(m){S.joinPin=m[1];h='patrols'}if(h==='leader'&&!isLeader())h='home';S.route=VIEWS[h]?h:'home';render()}
addEventListener('hashchange',route);
style0();function style0(){var s=document.createElement('style');s.textContent='@media(max-width:700px){.hide-sm{display:none!important}}';document.head.appendChild(s)}

/* ---------- boot ---------- */
var B=window.SV_BACKEND||{configured:false};
function loginEmail(u){u=String(u||'').trim();return u.indexOf('@')>=0?u:u.toLowerCase()+'@scouts.example.com'}
function authMsg(e){var c=(e&&e.code)||'';return {'auth/email-already-in-use':'That username or email is already taken.','auth/invalid-credential':'Wrong username or password.','auth/wrong-password':'Wrong username or password.','auth/user-not-found':'No account with that username or email.','auth/weak-password':'Password must be at least 6 characters.','auth/invalid-email':'That email address is not valid.','auth/too-many-requests':'Too many tries. Wait a minute and try again.','auth/network-request-failed':'No internet connection.','auth/requires-recent-login':'For safety, log out and log in again, then try once more.','auth/device-mode':'Password reset emails need the troop to be connected to Firebase. Ask your Scout Leader.'}[c]||((e&&e.message)||'Something went wrong.')}
async function boot(){try{S.sound=localStorage.getItem('sv_sound')!=='0'}catch(e){}
 if(!B.configured){welcome('setup');return}
 B.auth.onAuthStateChanged(function(u){if(u)startLive(u);else{S.mode=null;S.me=null;S.uid=null;welcome('auth')}})}
function computeAdmin(){var m=S.c.config.main;var a=!!(S.uid&&((m&&m.owner===S.uid)||S.c.admins[S.uid]));if(a&&!S.compkeySub)subCompkey();if(a!==S.admin){S.admin=a;schedule()}}
function isOwnerNow(){var m=S.c.config.main;return S.mode==='demo'?role()==='leader':!!(m&&m.owner===S.uid)}
function startLive(u){if(S.uid===u.uid)return;S.db=B.db;S.mode='live';S.uid=u.uid;S.authUser=u;$('#app').innerHTML='<div class="splash"><div><h1 style="color:#f6cf62">SCOUTVENTURE</h1><p style="color:#d8c8a2">Opening your troop…</p></div></div>';subscribe();
 var t0=Date.now();(function wait(){if((S.loaded.players&&S.loaded.config&&S.loaded.admins)||Date.now()-t0>12000){computeAdmin();
  if(S.pendingTroop&&!S.c.config.main){var cf={id:'main',owner:S.uid,season:'Season 1',seasonNo:1,started:Date.now()};S.db.doc('config/main').set(cf).then(function(){S.c.config.main=cf;S.pendingTroop=false;computeAdmin();afterLoad()},function(e){toast('Could not create the troop: '+e.message,'err');afterLoad()});return}
  if(S.pendingTroop&&S.c.config.main&&S.c.config.main.owner!==S.uid)toast('This site already has a troop leader. Ask them to make you a co-leader in Leader HQ.','err');S.pendingTroop=false;afterLoad()}else setTimeout(wait,150)})()}
function afterLoad(){var dev=null;try{dev=sessionStorage.getItem('sv_as')}catch(e){}
 if(S.admin&&dev&&S.c.players[dev])S.me=dev;else if(S.c.players[S.uid])S.me=S.uid;else{S.me=null;renderOnboard();return}route()}
var JUST_DELETED=(function(){try{var v=sessionStorage.getItem('sv_deleted');sessionStorage.removeItem('sv_deleted');return !!v}catch(e){return false}})();
function welcome(kind,msg){var tab=S.authTab||'in';if(JUST_DELETED&&!msg)msg='Your account has been deleted.';
 var card=kind==='setup'?'<p class="muted">This website is not connected to a database yet. Follow the setup steps in README.md to add your Firebase project. Until then you can explore everything in demo mode.</p><div class="row"><button class="btn" data-act="demo">'+ic('play')+'Try demo mode</button></div>'
 :'<div class="panel" style="max-width:440px;background:rgba(18,43,29,.92)"><div class="tabs" style="margin-top:0">'+[['in','Sign in'],['scout','New scout'],['leader','Scout leader']].map(function(t){return '<button class="'+(tab===t[0]?'on':'')+'" data-act="authtab" data-arg="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div><form id="authf" style="display:flex;flex-direction:column;gap:10px">'+
  (tab==='in'?'<label class="f">Username or email<input id="au" autocomplete="username" required></label><label class="f">Password<input id="ap" type="password" autocomplete="current-password" required></label><button class="btn" type="submit">'+ic('door')+'Sign in</button><button class="btn ghost sm" type="button" data-act="forgot">Forgot password?</button>'
  :tab==='scout'?'<p class="muted" style="margin:0">Pick a username and password you will remember. No email needed.</p><label class="f">Username<input id="au" autocomplete="username" pattern="[A-Za-z0-9._\\-]{3,20}" maxlength="20" placeholder="letters and numbers" required></label><label class="f">Password (6+ characters)<input id="ap" type="password" autocomplete="new-password" minlength="6" required></label><label class="f">Password again<input id="ap2" type="password" autocomplete="new-password" minlength="6" required></label><button class="btn" type="submit">'+ic('flag')+'Create scout account</button>'
  :'<p class="muted" style="margin:0">The first leader to sign up becomes the troop owner. Other leaders sign up here, then the owner makes them co-leaders.</p><label class="f">Email<input id="au" type="email" autocomplete="email" required></label><label class="f">Password (6+ characters)<input id="ap" type="password" autocomplete="new-password" minlength="6" required></label><button class="btn" type="submit">'+ic('shield')+'Create leader account</button>')+
  '<p id="aerr" style="color:#f3a48c;font-weight:800;margin:0"></p></form>'+(B.kind==='device'?'<p class="muted" style="margin-top:10px;font-size:13px">Accounts are saved in this browser. Sign in on the same device to continue your progress.</p>':'')+'<hr><button class="btn ghost sm" data-act="demo" style="width:100%">'+ic('play')+'Try demo mode instead</button></div>';
 $('#app').innerHTML='<div style="max-width:1100px;margin:0 auto;padding:16px"><section class="hero" style="min-height:min(80vh,620px)">'+scene()+'<div class="hcopy" style="max-width:600px"><div class="logo" style="font-size:clamp(30px,6vw,52px)">'+logoSvg().replace('<svg','<svg style="width:56px;height:56px"')+'<span>SCOUT<b>VENTURE</b></span></div><h2 style="color:var(--beige)">The Ultimate Scouting Challenge</h2><p>Crack Morse codes, read semaphore, master knots, find your way by compass and lead your patrol to the top of the leaderboard.</p>'+(msg?'<p class="muted">'+esc(msg)+'</p>':'')+card+'</div></section></div>';
 var f=$('#authf');if(f)f.addEventListener('submit',function(e){e.preventDefault();doAuth(tab)})}
ACT.authtab=function(t){S.authTab=t;welcome('auth')};
async function doAuth(tab){var u=$('#au').value.trim(),p=$('#ap').value,err=$('#aerr');err.textContent='';var btn=$('#authf button[type=submit]');btn.disabled=true;
 try{if(tab==='in')await B.auth.signInWithEmailAndPassword(loginEmail(u),p);
  else if(tab==='scout'){if(!/^[A-Za-z0-9._-]{3,20}$/.test(u))throw {message:'Username: 3–20 letters, numbers, dots, dashes or underscores.'};if(p!==$('#ap2').value)throw {message:'The two passwords do not match.'};await B.auth.createUserWithEmailAndPassword(loginEmail(u),p)}
  else{S.pendingTroop=true;await B.auth.createUserWithEmailAndPassword(u,p)}}
 catch(e){S.pendingTroop=false;err.textContent=authMsg(e);btn.disabled=false}}
ACT.forgot=function(){var u=($('#au')||{}).value||'';if(u.indexOf('@')<0){$('#aerr').textContent='Scouts: ask your Scout Leader to reset your password. Leaders: type your email above, then tap Forgot password.';return}B.auth.sendPasswordResetEmail(u).then(function(){toast('Password reset email sent to '+u)},function(e){$('#aerr').textContent=authMsg(e)})};
ACT.signout=async function(){if(!(await ask('Sign out of SCOUTVENTURE on this device?','Sign out')))return;try{sessionStorage.removeItem('sv_as')}catch(e){}B.auth.signOut().then(function(){location.hash='';location.reload()})};
ACT.retry=function(){location.reload()};
var OB={i:'tent',c:'#2c6a3c'};
function renderOnboard(){var adm=S.admin;
 $('#app').innerHTML='<div style="max-width:620px;margin:0 auto;padding:20px 16px 60px" class="view"><div class="logo" style="margin-bottom:14px">'+logoSvg()+'<span>SCOUT<b>VENTURE</b></span></div><div class="panel"><h2>'+(adm?'Set up as Scout Leader':'Create your scout profile')+'</h2><p class="muted">'+(adm?'You run this troop: you will get Leader HQ to build quizzes, launch competitions and manage patrols.':'Pick a name your leader will recognise and an emblem for your neckerchief.')+'</p>'+
 '<label class="f" style="margin-top:12px">Scout name<input id="obname" maxlength="24" autocomplete="nickname" placeholder="e.g. Sam R."></label>'+
 '<p style="font-weight:800;margin:14px 0 6px;color:var(--dim);font-size:14px">Emblem</p><div class="row" id="obic">'+AV_ICONS.map(function(i){return '<button class="iconbtn" style="'+(OB.i===i?'border-color:var(--gold2);background:var(--forest)':'')+'" data-act="obi" data-arg="'+i+'" aria-label="'+i+'">'+ic(i)+'</button>'}).join('')+'</div>'+
 '<p style="font-weight:800;margin:14px 0 6px;color:var(--dim);font-size:14px">Colour</p><div class="row">'+AV_COLS.map(function(c){return '<button class="iconbtn" style="background:'+c+';'+(OB.c===c?'outline:3px solid var(--gold2)':'')+'" data-act="obc" data-arg="'+c+'" aria-label="colour"></button>'}).join('')+'</div>'+
 (adm?'':'<label class="f" style="margin-top:14px">Patrol PIN (optional — you can join later)<input id="obpin" inputmode="numeric" maxlength="4" class="pin" placeholder="0000" value="'+esc(S.joinPin||'')+'"></label>')+
 '<div class="row" style="margin-top:18px"><button class="btn" data-act="obsave">'+ic('check')+'Start my adventure</button></div></div></div>';
 var n=$('#obname');if(n&&S.obName)n.value=S.obName}
ACT.obi=function(a){S.obName=($('#obname')||{}).value;OB.i=a;renderOnboard()};
ACT.obc=function(a){S.obName=($('#obname')||{}).value;OB.c=a;renderOnboard()};
ACT.obsave=async function(){var name=$('#obname').value.trim();if(name.length<2){toast('Please enter your scout name','err');return}
 var p={id:S.uid,name:name.slice(0,24),av:{i:OB.i,c:OB.c},patrol:'',role:S.admin?'leader':'scout',points:0,lifetime:0,months:{},done:{},cnt:{},stats:{},badges:{},created:Date.now(),last:Date.now(),acct:true};
 var pin=($('#obpin')||{}).value;if(pin&&/^\d{4}$/.test(pin)){var t=await findPatrolByPin(pin);if(t)p.patrol=t.id;else toast('No patrol has that PIN — you can join later.','err')}
 S.me=S.uid;var ok=await put('players',S.uid,p);if(ok){toast('Welcome to SCOUTVENTURE, '+name+'!');S.joinPin=null;location.hash='home';route()}};
async function findPatrolByPin(pin){var ps=patrols();for(var i=0;i<ps.length;i++){if(ps[i].pinHash&&ps[i].pinHash===await hash(ps[i].id+':'+pin))return ps[i]}return null}

/* ---------- demo ---------- */
ACT.demo=function(){S.mode='demo';var saved=null;try{saved=JSON.parse(localStorage.getItem('sv_demo2')||'null')}catch(e){}
 if(saved&&saved.c&&saved.me&&saved.c.players&&saved.c.players[saved.me]){COLS.forEach(function(c){S.c[c]=saved.c[c]||{}});S.me=saved.me}else seedDemo();
 location.hash='home';route();toast('Demo mode: try any role from your profile.')};
ACT.exitdemo=async function(){if(!(await ask('Leave demo mode? Demo progress stays on this device.','Leave demo')))return;location.hash='';location.reload()};
ACT.resetdemo=async function(){if(!(await ask('Reset the demo troop to its starting state?','Reset','danger')))return;seedDemo();saveDemo();render();toast('Demo reset')};
function seedDemo(){COLS.forEach(function(c){S.c[c]={}});var r=seeded('demo-troop');
 var pts=[['eagles','Eagles','eagle','#1f6f8b'],['wolves','Wolves','wolf','#6b4fa0'],['foxes','Foxes','fox','#c9462a'],['owls','Owls','owl','#8a5a2b']];
 var names=[['Maya K.','Omar S.','Lina H.','Jad F.'],['Noah B.','Sara M.','Karim T.','Ella W.'],['Rami N.','Zoe P.','Adam C.','Nour A.'],['Leo D.','Hana Y.','Ziad R.','Mila G.']];
 pts.forEach(function(t,ti){S.c.patrols[t[0]]={id:t[0],name:t[1],em:t[2],col:t[3],bonus:Math.floor(r()*4)*15,pinHash:'',created:Date.now(),demoPin:String(1000+ti*1111)};
  names[ti].forEach(function(n,i){var id='d'+ti+i,pt=Math.floor(60+r()*420);var mo={};mo[monthKey()]=Math.floor(pt*.6);var b={};BADGES.forEach(function(bd){if(r()<.25)b[bd.id]=Date.now()});
   S.c.players[id]={id:id,name:n,av:{i:rnd(AV_ICONS),c:rnd(AV_COLS)},patrol:t[0],role:i===0?'pl':'scout',points:pt,lifetime:pt+Math.floor(r()*300),months:mo,done:{},cnt:{},stats:{knowledge:{a:20,c:Math.floor(10+r()*10)}},badges:b,created:Date.now(),last:Date.now()-Math.floor(r()*86400000)}})});
 S.c.players.you={id:'you',name:'You (demo)',av:{i:'compass',c:'#d99a22'},patrol:'foxes',role:'scout',points:0,lifetime:0,months:{},done:{},cnt:{},stats:{},badges:{},created:Date.now(),last:Date.now()};S.me='you';
 S.c.config.main={id:'main',season:'Winter Camp 2026',seasonNo:3,started:Date.now()};
 S.c.seasons.s1={id:'s1',name:'Spring Trail 2026',player:'Maya K.',patrol:'Eagles',pts:612,date:Date.now()-200*864e5};S.c.seasons.s2={id:'s2',name:'Summer Jamboree 2026',player:'Rami N.',patrol:'Foxes',pts:701,date:Date.now()-90*864e5};
 S.c.quizzes.q1={id:'q1',title:'Patrol Camp Kit Check',desc:'Everything a patrol needs for a weekend camp.',time:25,patrols:[],created:Date.now(),qs:[{q:'What should you pack to purify water?',o:['Purifying tablets or a filter','A towel','Salt','Nothing'],a:0,hard:false},{q:'Which knot ties guy lines with adjustable tension?',o:['Taut-line hitch','Reef knot','Sheepshank','Figure of eight'],a:0,hard:true},{q:'How many people should a patrol first aid kit serve?',o:['The whole patrol','One person','Only the leader','Nobody'],a:0,hard:false}]};
 S.c.badgesdef.chef={id:'chef',n:'Camp Chef',i:'flame',c:'#a8662a',d:'Cooked a full patrol meal at camp'}}

/* ---------- views ---------- */
function lbList(rows,mine,limit,fmt){if(!rows.length)return '<p class="empty">No one on the board yet.</p>';return '<ol class="lb">'+rows.slice(0,limit||99).map(function(r,i){var p=r.p,t=r.t;if(p){var pt=patrolOf(p);return '<li class="'+(p.id===mine?'me':'')+'"><span class="pos">'+(i+1)+'</span>'+avatar(p)+'<span class="nm">'+esc(p.name)+'<small>'+(pt?esc(pt.name):'No patrol')+(p.role==='pl'?' · Patrol Leader':'')+'</small></span><span class="pts">'+(fmt?fmt(r.v):r.v)+'</span></li>'}
 return '<li class="'+(t.id===mine?'me':'')+'"><span class="pos">'+(i+1)+'</span><span class="av" style="background:'+esc(t.col||'#2c6a3c')+'">'+ic(t.em||'flag')+'</span><span class="nm">'+esc(t.name)+'<small>'+players().filter(function(x){return x.patrol===t.id}).length+' scouts</small></span><span class="pts">'+r.v+'</span></li>'}).join('')+'</ol>'}
VIEWS.home=function(){var p=me(),lv=level(p),c=cfg(),pt=patrolOf(p),rp=rankedPatrols();var comp=S.c.comp.live;var d=today();var dailyDone=p.done&&p.done['daily_'+skey(d)]!=null;
 var assigned=Object.values(S.c.quizzes).filter(function(q){return q&&q.title&&!q.mission&&(!q.game||GAMES[q.game])&&(!q.patrols||!q.patrols.length||(p.patrol&&q.patrols.indexOf(p.patrol)>=0))});
 var prow=rp.findIndex(function(r){return pt&&r.t.id===pt.id});
 return (comp&&comp.phase&&comp.phase!=='ended'?'<div class="banner live">'+ic('bolt')+'<span style="flex:1">Live competition: '+esc(comp.title)+'</span><a class="btn sm green" href="#compete">Join now</a></div>':'')+
 '<section class="hero">'+scene()+'<div class="hcopy"><span class="pill gold" style="align-self:flex-start">'+esc(c.season||'Season 1')+'</span><h1>Welcome back, '+esc(p.name.split(' ')[0])+'</h1><p>Level '+lv.l+' '+lv.t+(pt?' of the '+esc(pt.name)+' patrol':'')+'. '+lv.next+' points to the next level.</p><div class="xp" style="max-width:360px"><i style="width:'+lv.pct+'%"></i></div><div class="row" style="margin-top:6px"><button class="btn" data-act="daily">'+ic('flame')+(dailyDone?'Daily mission done':'Daily mission')+'</button><button class="btn ghost" data-act="spin">'+ic('wheel')+'Spin the wheel</button></div></div></section>'+
 '<div class="stats"><div class="stat"><div class="v">'+(p.points||0)+'</div><div class="l">Season points</div></div><div class="stat"><div class="v">#'+myRank()+'</div><div class="l">Your rank of '+players().length+'</div></div><div class="stat"><div class="v">'+badgeCount(p)+'/'+allBadges().length+'</div><div class="l">Badges collected</div></div><div class="stat"><div class="v">'+(pt?patrolPts(pt):'—')+'</div><div class="l">'+(pt?esc(pt.name)+' · #'+(prow+1):'Join a patrol')+'</div></div></div>'+
 '<div class="cols"><div>'+
 '<div class="parch"><div class="row"><span class="av" style="background:#d05a1f">'+ic('flame')+'</span><div style="flex:1"><h3>Daily mission · '+new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'})+'</h3><p class="muted">'+esc(dailyTheme().t)+' — 5 mixed challenges, new every day. +10 bonus.</p></div><button class="btn sm" data-act="daily">'+(dailyDone?'Play again':'Start')+'</button></div></div>'+
 (assigned.length?'<div class="sec"><h2>Assigned by your leader</h2></div><div class="grid">'+assigned.map(function(q){var done=p.done&&p.done['cq_'+skey(q.id)]!=null;return '<button class="game" data-act="'+(q.game?'game':'playquiz')+'" data-arg="'+esc(q.game||q.id)+'"><span class="badge-ic">'+ic(q.game?GAMES[q.game].icon:'flag')+'</span><span><h3>'+esc(q.title)+'</h3><p>'+(q.game?esc(q.desc||GAMES[q.game].desc):(q.qs||[]).length+' questions · '+(q.time||25)+'s each')+(q.patrols&&q.patrols.length?' · for your patrol':'')+'</p></span>'+(done?'<span class="tag">Done</span>':'')+'</button>'}).join('')+'</div>':'')+
 '<div class="sec"><h2>Quick play</h2></div><div class="grid"><button class="game" data-act="random"><span class="badge-ic">'+ic('shuffle')+'</span><span><h3>Random challenge</h3><p>Let fate choose your next challenge.</p></span></button><button class="game" data-act="spin"><span class="badge-ic">'+ic('wheel')+'</span><span><h3>Spin the wheel</h3><p>Spin for a challenge category.</p></span></button><a class="game" href="#missions" style="text-decoration:none;color:inherit"><span class="badge-ic">'+ic('map')+'</span><span><h3>Story missions</h3><p>'+MISSIONS.filter(function(m){return p.done&&p.done['mission_'+m.id]!=null}).length+' of '+MISSIONS.length+' completed</p></span></a></div>'+
 '<div class="sec"><h2>Progress</h2></div><div class="panel">'+progressBars(p)+'</div>'+
 '</div><div>'+
 '<div class="panel"><div class="row" style="margin-bottom:8px"><h3 style="flex:1">Leaderboard</h3><span class="pill">Live</span></div><div class="tabs">'+['Scouts','Patrols'].map(function(t){return '<button class="'+((S.tab.hl||'Scouts')===t?'on':'')+'" data-act="tab" data-arg="hl:'+t+'">'+t+'</button>'}).join('')+'</div>'+((S.tab.hl||'Scouts')==='Scouts'?lbList(rankedPlayers(),S.me,6):lbList(rp,p.patrol,6))+'<a href="#ranks" class="btn ghost sm" style="margin-top:10px;width:100%">All rankings</a></div>'+
 '<div class="panel" style="margin-top:16px"><div class="row" style="margin-bottom:10px"><h3 style="flex:1">Badges collected</h3><a href="#profile" class="muted">See all</a></div><div class="badges" style="grid-template-columns:repeat(auto-fill,minmax(74px,1fr))">'+allBadges().slice(0,8).map(function(b){return patch(b,p,true)}).join('')+'</div></div>'+
 '<div class="panel" style="margin-top:16px"><h3>Recent achievements</h3>'+recent(p)+'</div>'+
 '</div></div>'};
function recent(p){var b=Object.entries(p.badges||{}).sort(function(a,b){return b[1]-a[1]}).slice(0,4);var all=allBadges();if(!b.length&&!(p.log||[]).length)return '<p class="muted">Play any challenge to earn your first badge.</p>';
 return '<ul class="lb" style="margin-top:8px">'+b.map(function(x){var d=all.find(function(y){return y.id===x[0]});return d?'<li><span class="av" style="background:'+esc(d.c)+'">'+ic(d.i)+'</span><span class="nm">'+esc(d.n)+'<small>'+new Date(x[1]).toLocaleDateString()+'</small></span></li>':''}).join('')+(p.log||[]).slice(-3).reverse().map(function(l){return '<li><span class="av" style="background:#d99a22">'+ic('star')+'</span><span class="nm">'+esc(l.n)+'<small>'+new Date(l.t).toLocaleDateString()+'</small></span><span class="pts">+'+(+l.p||0)+'</span></li>'}).join('')+'</ul>'}
function progressBars(p){var c=p.cnt||{};var rows=[['Knowledge',(c.hist||0)+(c.gen||0)+(c.signs||0),40],['Skills',(c.morse||0)+(c.sema||0)+(c.compass||0)+(c.fa||0)+(c.knot||0)+(c.radio||0)+(c.camp||0)+(c.fire||0),60],['Intelligence',(c.mind||0),30],['Physical',(c.reflex||0)+(c.phys||0),10],['Missions',(c.mission||0),MISSIONS.length]];
 return rows.map(function(r){var pc=Math.min(100,Math.round(r[1]/r[2]*100));return '<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><b>'+r[0]+'</b><span class="muted">'+pc+'%</span></div><div class="bar"><i style="width:'+pc+'%"></i></div></div>'}).join('')}
function patch(b,p,small){var got=p&&p.badges&&p.badges[b.id];var g=bprog(p,b);return '<button class="patch'+(got?'':' locked')+'" data-act="badgeinfo" data-arg="'+esc(b.id)+'" title="'+esc(b.n)+'"><span class="disc" style="background:'+esc(b.c)+(small?';width:64px;height:64px':'')+'">'+ic(b.i)+'</span>'+(small?'':'<b>'+esc(b.n)+'</b><small>'+(got?'Earned':b.manual?'Awarded by leader':g[0]+' / '+g[1])+'</small>')+'</button>'}
ACT.badgeinfo=function(id){var b=allBadges().find(function(x){return x.id===id});if(!b)return;var p=me();var got=p.badges&&p.badges[id];var g=bprog(p,b);
 openModal('<div class="result" style="padding:0"><span class="patch'+(got?'':' locked')+'"><span class="disc" style="background:'+esc(b.c)+';width:120px;height:120px">'+ic(b.i)+'</span></span><h2>'+esc(b.n)+'</h2><p>'+esc(b.d)+'</p><p class="muted">'+(got?'Earned on '+new Date(got).toLocaleDateString():b.manual?'Your Scout Leader awards this badge.':'Progress: '+g[0]+' of '+g[1])+'</p><button class="btn" data-act="close">Close</button></div>')};
VIEWS.play=function(){return '<div class="sec" style="margin-top:0"><h1>Choose your challenge</h1><span class="sp"></span><button class="btn sm ghost" data-act="random">'+ic('shuffle')+'Random</button><button class="btn sm ghost" data-act="spin">'+ic('wheel')+'Spin</button></div><p class="muted" style="margin-bottom:14px">Correct answer +10 · Hard question +20 · Points count the first time you solve each challenge.</p>'+
 CATS.map(function(c){return '<section class="catband"><header>'+ic(c.icon)+'<div><h2>'+c.name+'</h2><p class="muted">'+c.desc+'</p></div></header><div class="grid">'+c.games.map(gameCard).join('')+'</div></section>'}).join('')};
function gameCard(g){return '<button class="game" data-act="game" data-arg="'+g.id+'"><span class="badge-ic">'+ic(g.icon)+'</span><span><h3>'+g.name+'</h3><p>'+g.desc+'</p></span>'+(g.team?'<span class="tag">Team</span>':'')+'</button>'}
VIEWS.missions=function(){var p=me();var custom=Object.values(S.c.quizzes).filter(function(q){return q&&q.mission&&(!q.patrols||!q.patrols.length||q.patrols.indexOf(p.patrol)>=0)});
 return '<div class="sec" style="margin-top:0"><h1>Story missions</h1></div><p class="muted" style="margin-bottom:14px">Each mission is an adventure in stages. You have three lanterns — lose them all and the mission fails. Finish for +50.</p><div class="grid">'+
 MISSIONS.map(function(m){var done=p.done&&p.done['mission_'+m.id]!=null;return '<button class="game" data-act="mission" data-arg="'+m.id+'" style="flex-direction:column"><div class="row" style="width:100%"><span class="badge-ic">'+ic(m.icon)+'</span><div style="flex:1"><h3>'+m.name+'</h3><p>'+m.stages.length+' stages · '+m.level+'</p></div></div><p style="color:var(--sand)">'+m.blurb+'</p>'+(done?'<span class="tag">Completed</span>':'')+'</button>'}).join('')+
 custom.map(function(q){var done=p.done&&p.done['mission_c'+skey(q.id)]!=null;return '<button class="game" data-act="cmission" data-arg="'+esc(q.id)+'" style="flex-direction:column"><div class="row" style="width:100%"><span class="badge-ic">'+ic('flag')+'</span><div style="flex:1"><h3>'+esc(q.title)+'</h3><p>'+(q.qs||[]).length+' stages · by your leader</p></div></div><p style="color:var(--sand)">'+esc(q.desc||'')+'</p>'+(done?'<span class="tag">Completed</span>':'')+'</button>'}).join('')+'</div>'};
VIEWS.ranks=function(){var t=S.tab.rk||'Scouts';var mk=monthKey();var body;
 if(t==='Scouts')body=lbList(rankedPlayers(),S.me);else if(t==='Patrols')body=lbList(rankedPatrols(),me().patrol);else if(t==='This month')body=lbList(rankedPlayers(function(p){return (p.months&&p.months[mk])||0}),S.me);else if(t==='All-time')body=lbList(rankedPlayers(function(p){return p.lifetime||0}),S.me);
 else{var ss=Object.values(S.c.seasons).sort(function(a,b){return b.date-a.date});body=ss.length?'<ul class="lb">'+ss.map(function(s){return '<li><span class="av" style="background:#d99a22">'+ic('trophy')+'</span><span class="nm">'+esc(s.name)+'<small>Champion: '+esc(s.player||'—')+' · Patrol: '+esc(s.patrol||'—')+'</small></span><span class="pts">'+(+s.pts||0)+'</span></li>'}).join('')+'</ul>':'<p class="empty">Champions are crowned when your leader closes a season.</p>'}
 return '<div class="sec" style="margin-top:0"><h1>Rankings</h1><span class="sp"></span><span class="pill">Updates live</span></div><div class="tabs">'+['Scouts','Patrols','This month','All-time','Season champions'].map(function(x){return '<button class="'+(t===x?'on':'')+'" data-act="tab" data-arg="rk:'+x+'">'+x+'</button>'}).join('')+'</div><p class="muted" style="margin-bottom:10px">'+(t==='This month'?monthName(mk):t==='Patrols'?'Members\' season points plus teamwork bonuses':esc(cfg().season))+'</p><div class="panel">'+body+'</div>'};
VIEWS.patrols=function(){var p=me(),pt=patrolOf(p);var canManage=pt&&(isLeader()||p.role==='pl');
 var mine=pt?'<div class="panel"><div class="row"><span class="av big" style="background:'+esc(pt.col)+'">'+ic(pt.em||'flag')+'</span><div style="flex:1"><p class="muted">Your patrol</p><h1>'+esc(pt.name)+'</h1><p><b style="color:var(--gold2)">'+patrolPts(pt)+'</b> points · rank #'+(rankedPatrols().findIndex(function(r){return r.t.id===pt.id})+1)+(pt.bonus?' · '+pt.bonus+' teamwork bonus':'')+'</p></div></div>'+
  '<h3 style="margin:16px 0 8px">Members</h3>'+memberTable(pt,canManage)+
  '<div class="row" style="margin-top:14px">'+(canManage?'<button class="btn sm" data-act="showpin" data-arg="'+esc(pt.id)+'">'+ic('qr')+'Invite: new PIN & QR</button><button class="btn sm ghost" data-act="renamept" data-arg="'+esc(pt.id)+'">'+ic('edit')+'Rename</button>':'')+'<button class="btn sm ghost" data-act="leavept">'+ic('door')+'Leave patrol</button></div></div>'
  :'<div class="cols"><div class="panel"><h2>Join a patrol</h2><p class="muted">Ask your Patrol Leader for the 4-digit PIN or scan their QR code.</p><input id="joinpin" class="pin" inputmode="numeric" maxlength="4" placeholder="0000" style="margin:12px 0" value="'+esc(S.joinPin||'')+'"><button class="btn" data-act="joinpt">'+ic('people')+'Join patrol</button></div><div class="panel"><h2>Start a new patrol</h2><p class="muted">You will become its Patrol Leader.</p><label class="f" style="margin-top:10px">Patrol name<input id="newpt" maxlength="20" placeholder="e.g. Falcons"></label><div class="row" style="margin-top:12px"><button class="btn green" data-act="creatept">'+ic('plus')+'Create patrol</button></div></div></div>';
 return '<div class="sec" style="margin-top:0"><h1>Patrols</h1></div>'+mine+'<div class="sec"><h2>Patrol standings</h2><span class="sp"></span><span class="pill">Live</span></div><div class="panel">'+lbList(rankedPatrols(),p.patrol)+'</div>'};
function memberTable(pt,manage){var ms=players().filter(function(x){return x.patrol===pt.id}).sort(function(a,b){return (b.points||0)-(a.points||0)});if(!ms.length)return '<p class="muted">No members yet.</p>';
 return '<table class="stack"><thead><tr><th>Scout</th><th class="n">Points</th><th class="n">Badges</th><th>Last active</th>'+(manage?'<th></th>':'')+'</tr></thead><tbody>'+ms.map(function(m){return '<tr><td><span class="row" style="flex-wrap:nowrap">'+avatar(m)+'<b>'+esc(m.name)+'</b>'+(m.role==='pl'?' <span class="pill gold">PL</span>':'')+'</span></td><td class="n">'+(m.points||0)+'</td><td class="n">'+badgeCount(m)+'</td><td>'+(m.last?new Date(m.last).toLocaleDateString():'—')+'</td>'+(manage?'<td>'+(m.id!==S.me&&isLeader()?'<button class="btn sm ghost" data-act="kick" data-arg="'+esc(m.id)+'">Remove</button>':'')+'</td>':'')+'</tr>'}).join('')+'</tbody></table>'}
ACT.joinpt=async function(){var pin=$('#joinpin').value.trim();if(!/^\d{4}$/.test(pin)){toast('Enter the 4-digit PIN','err');return}var t=null;if(S.mode==='demo')t=patrols().find(function(x){return x.demoPin===pin});else t=await findPatrolByPin(pin);if(!t){SFX.no();toast('No patrol with that PIN. Check with your Patrol Leader.','err');return}
 var n=clone(me());n.patrol=t.id;if(n.role==='pl')n.role='scout';if(S.admin&&S.mode!=='demo')n.role='leader';S.joinPin=null;await put('players',n.id,n);SFX.ok();toast('You joined the '+t.name+'!');history.replaceState(null,'','#patrols')};
ACT.creatept=async function(){var name=$('#newpt').value.trim();if(name.length<2){toast('Give your patrol a name','err');return}var id=rid('pt');var pin=pin4();var t={id:id,name:name.slice(0,20),em:rnd(['eagle','wolf','owl','fox','mountain','flame']),col:rnd(AV_COLS),bonus:0,pinHash:await hash(id+':'+pin),created:Date.now(),by:S.me};if(S.mode==='demo')t.demoPin=pin;
 if(!(await put('patrols',id,t)))return;var n=clone(me());n.patrol=id;if(!isLeader())n.role='pl';await put('players',n.id,n);showPin(t,pin)};
ACT.showpin=async function(id){var t=S.c.patrols[id];if(!t)return;var pin=pin4();var n=clone(t);n.pinHash=await hash(id+':'+pin);if(S.mode==='demo')n.demoPin=pin;await put('patrols',id,n);showPin(n,pin)};
function showPin(t,pin){var url=(APP_URL||'')+'#join-'+pin;openModal('<div class="result" style="padding:0"><h2>Join the '+esc(t.name)+'</h2><p class="muted">Scouts enter this PIN on the Patrols screen, or scan the code.</p><div class="big" style="letter-spacing:12px">'+pin+'</div><div class="qr" id="qrbox"></div><p class="muted">Making a new PIN switches off the old one.</p><div class="row"><button class="btn ghost" data-act="copy" data-arg="'+esc(url)+'">Copy join link</button><button class="btn" data-act="close">Done</button></div></div>');drawQR($('#qrbox'),url)}
function drawQR(el,text){if(!el)return;if(!APP_URL){el.outerHTML='<p class="muted">QR codes appear once the app has its share link.</p>';return}if(window.QRCode){try{new QRCode(el,{text:text,width:180,height:180,colorDark:'#0c1f15',colorLight:'#ffffff'})}catch(e){el.remove()}}else{el.innerHTML='<p style="color:#333">Loading…</p>';setTimeout(function(){el.innerHTML='';if(window.QRCode)drawQR(el,text);else el.remove()},1500)}}
ACT.copy=function(t){try{navigator.clipboard.writeText(t).then(function(){toast('Copied')},function(){toast(t)})}catch(e){toast(t)}};
ACT.renamept=function(id){var t=S.c.patrols[id];openModal('<h3>Rename patrol</h3><input id="rnpt" maxlength="20" value="'+esc(t.name)+'" style="margin:12px 0"><p style="font-weight:800;color:var(--dim);font-size:14px">Emblem</p><div class="row" style="margin-bottom:12px">'+['eagle','wolf','owl','fox','mountain','flame','star','tent'].map(function(i){return '<button class="iconbtn" data-act="ptem" data-arg="'+id+':'+i+'" style="'+(t.em===i?'border-color:var(--gold2)':'')+'">'+ic(i)+'</button>'}).join('')+'</div><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="ptsave" data-arg="'+esc(id)+'">Save</button></div>')};
ACT.ptem=function(a){var p=a.split(':');var n=clone(S.c.patrols[p[0]]);n.em=p[1];put('patrols',p[0],n);var v=$('#rnpt').value;ACT.renamept(p[0]);$('#rnpt').value=v};
ACT.ptsave=function(id){var v=$('#rnpt').value.trim();if(v.length<2)return;var n=clone(S.c.patrols[id]);n.name=v.slice(0,20);put('patrols',id,n);closeModal()};
ACT.leavept=async function(){if(!(await ask('Leave your patrol? Your points stop counting for it.','Leave')))return;var n=clone(me());n.patrol='';if(n.role==='pl')n.role='scout';put('players',n.id,n)};
ACT.kick=async function(id){var m=S.c.players[id];if(!(await ask('Remove '+m.name+' from the patrol?','Remove','danger')))return;var n=clone(m);n.patrol='';if(n.role==='pl')n.role='scout';put('players',id,n)};
VIEWS.profile=function(){var p=me(),lv=level(p),pt=patrolOf(p);var st=p.stats||{};var a=0,c=0;Object.values(st).forEach(function(x){a+=x.a||0;c+=x.c||0});
 var demoRoles=S.mode==='demo'?'<div class="panel" style="margin-top:16px"><h3>Demo: try a role</h3><p class="muted">Switch to see what each account type can do.</p><div class="tabs">'+[['scout','Scout'],['pl','Patrol Leader'],['leader','Scout Leader']].map(function(r){return '<button class="'+(p.role===r[0]?'on':'')+'" data-act="demorole" data-arg="'+r[0]+'">'+r[1]+'</button>'}).join('')+'</div><button class="btn sm ghost" data-act="resetdemo">Reset demo troop</button></div>':'';
 var tablet=(S.admin&&S.mode==='live')||(S.mode==='demo'&&p.role==='leader')?'<div class="panel" style="margin-top:16px"><h3>Shared tablet mode</h3><p class="muted">Let scouts without their own account play on this device. They pick their name and enter the personal PIN you set in Leader HQ → Scouts & patrols.</p><button class="btn sm" data-act="tabletlogin">'+ic('user')+'Hand device to a scout</button></div>':'';
 var back=S.me!==(S.mode==='demo'?'you':S.uid)?'<div class="banner">Playing as '+esc(p.name)+' on this device <button class="btn sm ghost" data-act="tabletback">Back to my profile</button></div>':'';
 return back+'<div class="panel"><div class="row">'+avatar(p,true)+'<div style="flex:1"><h1>'+esc(p.name)+'</h1><p class="muted">'+{scout:'Scout',pl:'Patrol Leader',leader:'Scout Leader'}[role()]+(pt?' · '+esc(pt.name):'')+'</p><p>Level '+lv.l+' '+lv.t+' · '+(p.lifetime||0)+' points all-time</p><div class="xp" style="max-width:320px"><i style="width:'+lv.pct+'%"></i></div></div><button class="btn sm ghost" data-act="editme">'+ic('edit')+'Edit</button></div>'+
 '<div class="stats" style="margin-bottom:0"><div class="stat"><div class="v">'+(p.points||0)+'</div><div class="l">Season points</div></div><div class="stat"><div class="v">'+(a?Math.round(c/a*100):0)+'%</div><div class="l">Accuracy ('+a+' answers)</div></div><div class="stat"><div class="v">'+((p.cnt&&p.cnt.mission)||0)+'</div><div class="l">Missions done</div></div><div class="stat"><div class="v">'+badgeCount(p)+'</div><div class="l">Badges</div></div></div></div>'+
 accountPanel()+'<div class="sec"><h2>Badge collection</h2></div><div class="panel"><div class="badges">'+allBadges().map(function(b){return patch(b,p)}).join('')+'</div></div>'+demoRoles+tablet};
function loginName(){var e=(S.authUser&&S.authUser.email)||'';return e.replace(/@scouts\.example\.com$/,'')}
function accountPanel(){if(S.mode!=='live')return '';if(S.me!==S.uid)return '';var dev=B.kind==='device';
 return '<div class="sec"><h2>Account</h2></div><div class="panel"><p>Signed in as <b>'+esc(loginName())+'</b>. '+(dev?'Your progress is saved to your account in this browser.':'Your progress is saved to your account and follows you to any phone, iPad or PC.')+'</p>'+(dev?'<p class="muted">Device accounts: this troop is not connected to the cloud yet, so sign in on this same device and browser to keep your progress. Your Scout Leader can connect Firebase to use any device.</p>':'')+
 '<div class="row" style="margin-top:12px"><button class="btn ghost" data-act="signout">'+ic('door')+'Log out</button><button class="btn red" data-act="delacct">'+ic('trash')+'Delete my account</button></div></div>'}
ACT.delacct=function(){var m=S.c.config.main;if(m&&m.owner===S.uid){openModal('<h3>You own this troop</h3><p style="margin:10px 0">The troop owner\'s account can\'t be deleted, because the whole troop depends on it. Your scouts\' accounts and progress would be left without a leader.</p><p class="muted">To close the troop completely, delete the project in Firebase (or clear this browser\'s site data on a device-only troop).</p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-act="close">OK</button></div>');return}
 openModal('<h3>Delete your account?</h3><p style="margin:10px 0">This permanently deletes your login, your points, badges and progress. It can\'t be undone.</p><label class="f">Type your password to confirm<input id="delpw" type="password" autocomplete="current-password"></label><p id="delerr" style="color:#f3a48c;font-weight:800;margin:8px 0 0"></p><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="close">Cancel</button><button class="btn red" data-act="delgo">'+ic('trash')+'Delete forever</button></div>')};
ACT.delgo=async function(_,btn){var pw=$('#delpw').value,er=$('#delerr');er.textContent='';if(!pw){er.textContent='Enter your password.';return}btn.disabled=true;
 try{await B.reauth(S.authUser.email,pw)}catch(e){er.textContent=authMsg(e);btn.disabled=false;return}
 try{var uid=S.uid;S.deleting=true;await S.db.doc('players/'+uid).delete();if(S.c.answers[uid])await S.db.doc('answers/'+uid).delete();if(S.c.admins[uid])await S.db.doc('admins/'+uid).delete();
  await B.auth.currentUser.delete();try{sessionStorage.removeItem('sv_as')}catch(e){}try{sessionStorage.setItem('sv_deleted','1')}catch(e){}location.hash='';location.reload()}
 catch(e){S.deleting=false;er.textContent='Could not delete: '+authMsg(e);btn.disabled=false}};
ACT.demorole=function(r){var n=clone(me());n.role=r;put('players',n.id,n);toast('You are now a '+{scout:'Scout',pl:'Patrol Leader',leader:'Scout Leader'}[r])};
ACT.editme=function(){var p=me();OB.i=p.av.i;OB.c=p.av.c;openModal('<h3>Edit profile</h3><label class="f" style="margin:12px 0">Scout name<input id="edname" maxlength="24" value="'+esc(p.name)+'"></label><div class="row" style="margin-bottom:10px">'+AV_ICONS.map(function(i){return '<button class="iconbtn" data-act="edi" data-arg="'+i+'">'+ic(i)+'</button>'}).join('')+'</div><div class="row" style="margin-bottom:14px">'+AV_COLS.map(function(c){return '<button class="iconbtn" style="background:'+c+'" data-act="edc" data-arg="'+c+'" aria-label="colour"></button>'}).join('')+'</div><div class="row" style="justify-content:space-between"><span id="edprev">'+avatar(p,true)+'</span><span class="row"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="edsave">Save</button></span></div>')};
ACT.edi=function(i){OB.i=i;$('#edprev').innerHTML=avatar({av:OB},true)};ACT.edc=function(c){OB.c=c;$('#edprev').innerHTML=avatar({av:OB},true)};
ACT.edsave=function(){var v=$('#edname').value.trim();if(v.length<2)return;var n=clone(me());n.name=v.slice(0,24);n.av={i:OB.i,c:OB.c};put('players',n.id,n);closeModal()};
ACT.tabletlogin=function(){var ros=players().filter(function(x){return x.pinHash}).sort(function(a,b){return a.name.localeCompare(b.name)});if(!ros.length){toast('Add roster scouts with PINs in Leader HQ → Scouts first.','err');return}
 openModal('<h3>Who is playing?</h3><select id="tbwho" style="margin:12px 0">'+ros.map(function(r){return '<option value="'+esc(r.id)+'">'+esc(r.name)+'</option>'}).join('')+'</select><input id="tbpin" class="pin" inputmode="numeric" maxlength="4" placeholder="PIN"><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="tabletgo">Start playing</button></div>')};
ACT.tabletgo=async function(){var id=$('#tbwho').value,pin=$('#tbpin').value;var p=S.c.players[id];if(!p||p.pinHash!==await hash(id+':'+pin)){SFX.no();toast('Wrong PIN','err');return}closeModal();S.me=id;try{sessionStorage.setItem('sv_as',id)}catch(e){}toast('Have fun, '+p.name+'!');location.hash='home';render()};
ACT.tabletback=function(){S.me=S.mode==='demo'?'you':S.uid;try{sessionStorage.removeItem('sv_as')}catch(e){}render()};
var APP_URL=location.origin+location.pathname;
