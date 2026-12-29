(function(){
var LV=30,KEY="twm_cipher1",$=function(id){return document.getElementById(id)};
var P={stars:[]};
var START_LEVEL=1;
try{var sv=JSON.parse(localStorage.getItem(KEY));if(sv&&sv.stars)P=sv}catch(e){}
while(P.stars.length<START_LEVEL-1)P.stars.push(1);
if(P.sound===undefined)P.sound=true;
var CAN=true;try{localStorage.setItem("twm_t","1");localStorage.removeItem("twm_t")}catch(e){CAN=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}pushCloud()}
function cur(){return Math.min(P.stars.length+1,LV+1)}
function total(){return P.stars.reduce(function(a,b){return a+(b||0)},0)}

/* ---------- cloud sync (claude.ai hosted page, signed in) ---------- */
var CL={doc:null,ready:false,state:"local"};
function syncTxt(){var t={local:"Saved on this device only. Use a save code to move it.",wait:"Syncing with your account...",cloud:"\u2601 Synced to your account",err:"Account sync unavailable. Saved on this device."};$("sync").textContent=t[CL.state]}
function merge(a,b){var o=[],n=Math.max(a.length,b.length);for(var i=0;i<n;i++)o.push(Math.max(a[i]||0,b[i]||0));return o.slice(0,LV)}
function pushCloud(){
  if(!CL.doc||!CL.ready)return;
  CL.doc.set({stars:P.stars.slice(),t:Date.now()}).then(function(){CL.state="cloud";$("warn").hidden=true;syncTxt()},function(){CL.state="err";syncTxt()});
}
function readCloud(tries){
  CL.doc.get().then(function(s){
    if(s.exists){var d=s.data()||{};if(Array.isArray(d.stars)){var m=merge(d.stars.map(Number),P.stars);if(m.join()!==P.stars.join()){P.stars=m;try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}if(!$("lobby").hidden&&!S.busy)renderMap()}}}
    if(s.metadata&&s.metadata.fromCache){if(tries<3){setTimeout(function(){readCloud(tries+1)},1500)}else{CL.state="err";syncTxt()}return}
    CL.ready=true;pushCloud();
  },function(){CL.state="err";syncTxt()});
}
function initCloud(){
  if(!(window.claude&&claude.use))return;
  CL.state="wait";syncTxt();
  Promise.all([claude.use("db"),claude.use("user")]).then(function(r){
    if(!r[0]||!r[1]){CL.state="local";syncTxt();return}
    return r[1].id().then(function(id){
      if(!id){CL.state="local";syncTxt();return}
      CL.doc=r[0].doc("data/users/"+id+"/progress");readCloud(0);
    });
  }).catch(function(){CL.state="err";syncTxt()});
}

/* ---------- sound and voice ---------- */
var AC=null,T=[];
function ac(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==="suspended")AC.resume()}catch(e){}return AC}
document.addEventListener("pointerdown",ac);
function tone(f,t,d,ty,v){var a=AC;if(!a||!P.sound)return;var o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=ty||"sine";o.frequency.value=f;g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(v||0.18,s+0.02);g.gain.exponentialRampToValueAtTime(0.0001,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+0.05)}
function sfx(n,x){
  if(n==="tap")tone(520,0,.08,"triangle");
  else if(n==="sub"){tone(330,0,.1,"square",.08);tone(440,.08,.12,"square",.08)}
  else if(n==="win")[523,659,784,1047].forEach(function(f,i){tone(f,i*.12,.35,"triangle")});
  else if(n==="lose")[392,330,262,196].forEach(function(f,i){tone(f,i*.18,.4,"sawtooth",.09)});
  else if(n==="star")tone(700+x*180,0,.3,"sine");
  else if(n==="unlock"){tone(900,0,.05,"square",.1);tone(1200,.12,.05,"square",.1);tone(600,.45,.25,"triangle",.12)}
  else if(n==="chime"){tone(784,0,.4);tone(1175,.15,.6)}
}
function say(t){if(!P.sound||!window.speechSynthesis)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.pitch=1.1;speechSynthesis.speak(u)}catch(e){}}
function later(f,ms){T.push(setTimeout(f,ms))}
function clearT(){T.forEach(clearTimeout);T=[];S.busy=false}
function leave(){var p=S.pend;S.pend=null;showLobby(p||{})}

/* ---------- lobby ---------- */
function renderMap(o){o=o||{};var lk=o.unlock||0,LK='<svg class="lk" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path class="sh" d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/></svg>';
  var map=$("map"),W=map.clientWidth||400,step=96,padT=60,padB=70,H=LV*step+padT+padB,C=cur();
  map.style.height=H+"px";
  var pts=[];for(var i=0;i<LV;i++)pts.push([W/2+Math.sin(i*0.85)*W*0.3,H-padB-i*step]);
  function seg(a,b){var m=step/2;return" C"+a[0]+","+(a[1]-m)+" "+b[0]+","+(b[1]+m)+" "+b[0]+","+b[1]}
  var d="M"+pts[0][0]+","+pts[0][1],dd=d;
  for(i=1;i<LV;i++){d+=seg(pts[i-1],pts[i]);if(i<C&&i+1!==lk)dd+=seg(pts[i-1],pts[i])}
  var h='<svg aria-hidden="true"><path d="'+d+'" fill="none" stroke="var(--path)" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 24"/><path d="'+d+'" fill="none" stroke="var(--path)" stroke-width="6" stroke-linecap="round" opacity=".5"/><path d="'+dd+'" fill="none" stroke="var(--done)" stroke-width="6" stroke-linecap="round"/></svg>';
  for(i=0;i<LV;i++){
    var L=i+1,s=P.stars[i]||0,lockd=L>C||L===lk,cls="node"+(L%10===0?" boss":"")+(lockd?" lock":L<C?" done":" cur")+(L===o.fresh?" fresh":"")+(L===o.pop?" pop":"");
    var lab=lockd?LK:L,stars="",sz=L%10===0?34:29;if(!lockd&&L<C){stars='<span class="st">';for(var j=0;j<3;j++)stars+='<b class="'+(j<s?"f":"")+'" style="--i:'+j+'">'+(j<s?"★":"☆")+'</b>';stars+="</span>"}
    h+='<button class="'+cls+'" data-l="'+L+'" style="left:'+(pts[i][0]-sz)+'px;top:'+(pts[i][1]-sz)+'px" aria-label="Level '+L+(L>C?", locked":"")+'">'+lab+stars+'</button>';
    if(L===C&&L!==lk)h+='<div class="pin" style="left:'+pts[i][0]+'px;top:'+pts[i][1]+'px">🧠</div>';
  }
  map.innerHTML=h;
  map.querySelectorAll(".node").forEach(function(b){b.addEventListener("click",function(){var l=+b.dataset.l;if(l<=C&&l<=LV)start(l)})});
  $("tot").textContent="★ "+total()+" / "+LV*3;
  $("lsub").textContent=C>LV?"All 30 locks cracked.":"Next up: level "+C+" of "+LV+".";
}
function showLobby(o){
  clearT();o=o||{};
  $("game").hidden=true;$("lobby").hidden=false;renderMap(o);
  var m=$("map"),q=function(l){return m.querySelector('[data-l="'+l+'"]')};
  var c=(o.fresh&&q(o.fresh))||m.querySelector(".cur")||m.querySelector(".node");
  if(c)c.scrollIntoView({block:"center"});
  if(!o.fresh&&!o.unlock)return;
  S.busy=true;
  if(o.fresh){var s=P.stars[o.fresh-1]||0;for(var k=0;k<s;k++)(function(k){later(function(){sfx("star",k)},350+k*280)})(k)}
  if(o.unlock){
    later(function(){var n=q(o.unlock);if(n)n.scrollIntoView({block:"center",behavior:"smooth"})},1500);
    later(function(){var n=q(o.unlock);if(n){n.classList.add("opening");sfx("unlock")}},2500);
    later(function(){renderMap({pop:o.unlock});sfx("chime");say("Level "+o.unlock+" unlocked.");S.busy=false},3600);
  }else later(function(){S.busy=false},1500);
}

/* ---------- game ---------- */
var SYM=["▲","●","■","◆","★","✚","⬢","☾","✿"],COL=["#e4572e","#d9922a","#1f9a98","#4a7bdc","#9358c8","#d94a8c","#3d9a5c","#6f7683","#b27a38"];
var S={L:1,k:null,code:[],hist:[],cur:[],phase:"",next:""};
function cfg(L){
  var len=L<4?3:L<10?4:L<20?5:6,col=Math.min(4+Math.floor(L/4),9),rep=L>=6,mode=L<10?"full":L<20?"sum":"exact";
  if(!rep&&col<len)col=len;
  var g=Math.ceil(len*1.8+col*0.5)-Math.floor(L/6)+(mode==="sum"?3:mode==="exact"?4:0);
  return{len:len,col:col,rep:rep,mode:mode,g:Math.max(g,6)};
}
var RULE={
 full:"Clue: green = right symbol in the right slot. Amber = right symbol in the wrong slot.",
 sum:"Clue: only how many of your symbols are in the code at all. Slots stay hidden.",
 exact:"Clue: only how many of your symbols are in exactly the right slot. Nothing else."
};
function start(L){clearT();S.pend=null;S.L=L;$("lobby").hidden=true;$("game").hidden=false;round()}
function sym(i,cls){var b=document.createElement(cls||"span");b.className="sym";b.style.background=COL[i];b.textContent=SYM[i];b.setAttribute("aria-label","Symbol "+(i+1));return b}
function round(){
  var k=cfg(S.L);S.k=k;S.hist=[];S.cur=[];S.phase="play";
  var pool=[];for(var i=0;i<k.col;i++)pool.push(i);
  S.code=[];
  for(i=0;i<k.len;i++){
    if(k.rep)S.code.push(pool[Math.floor(Math.random()*pool.length)]);
    else S.code.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  }
  $("glvl").textContent="Level "+S.L;
  $("tt").textContent="Crack the "+k.len+"-symbol code";
  $("tp").textContent=k.col+" symbols in play. "+(k.rep?"Symbols can repeat. ":"No symbol repeats. ")+RULE[k.mode];
  var pal=$("pal");pal.innerHTML="";
  for(i=0;i<k.col;i++){(function(n){var b=sym(n,"button");b.addEventListener("click",function(){add(n)});pal.appendChild(b)})(i)}
  pal.hidden=false;$("clr").hidden=false;$("msg").textContent="";
  $("go").textContent="Lock in guess";
  draw();
}
function draw(){
  var k=S.k;
  $("left").textContent=(k.g-S.hist.length)+" guesses left";
  var h=$("hist");h.innerHTML="";
  S.hist.forEach(function(r,j){
    var row=document.createElement("div");row.className="row";
    var n=document.createElement("span");n.className="n";n.textContent=j+1;row.appendChild(n);
    r.g.forEach(function(x){row.appendChild(sym(x))});
    var fb=document.createElement("span");fb.className="fb";
    fb.innerHTML=k.mode==="full"?"<i>"+r.e+" ●</i> <u>"+(r.c-r.e)+" ○</u>":k.mode==="sum"?r.c+" in code":r.e+" in place";
    row.appendChild(fb);h.appendChild(row);
  });
  h.scrollTop=h.scrollHeight;
  var sl=$("slots");sl.innerHTML="";
  for(var i=0;i<k.len;i++){
    var v=S.cur[i],b=v===undefined?sym(0,"button"):sym(v,"button");
    if(v===undefined){b.className="sym empty";b.style.background="";b.setAttribute("aria-label","Empty slot "+(i+1))}
    else(function(idx){b.setAttribute("aria-label","Slot "+(idx+1)+", tap to remove");b.addEventListener("click",function(){if(S.phase==="play"){S.cur.splice(idx,1);draw()}})})(i);
    sl.appendChild(b);
  }
  $("go").disabled=S.phase==="play"&&S.cur.length!==k.len;
}
function add(n){
  if(S.phase!=="play"||S.cur.length>=S.k.len)return;
  if(!S.k.rep&&S.cur.indexOf(n)>=0){$("msg").textContent="No repeats on this level.";return}
  $("msg").textContent="";S.cur.push(n);sfx("tap");draw();
}
function submit(){if(S.cur.length!==S.k.len)return;
  var k=S.k,g=S.cur.slice(),e=0,cnt={},gc={},c=0,i;
  for(i=0;i<k.len;i++){if(g[i]===S.code[i])e++;cnt[S.code[i]]=(cnt[S.code[i]]||0)+1;gc[g[i]]=(gc[g[i]]||0)+1}
  for(var s in gc)c+=Math.min(gc[s],cnt[s]||0);
  S.hist.push({g:g,e:e,c:c});S.cur=[];sfx("sub");
  if(e===k.len)return end(true);
  if(S.hist.length>=k.g)return end(false);
  draw();
}
function end(win){
  S.phase="end";draw();
  $("pal").hidden=true;$("clr").hidden=true;$("go").disabled=false;
  var sl=$("slots");sl.innerHTML="";S.code.forEach(function(x){var b=sym(x);b.style.width=b.style.height="46px";b.style.fontSize="21px";sl.appendChild(b)});
  if(win){
    var r=S.hist.length/S.k.g,s=r<=0.5?3:r<=0.8?2:1,i=S.L-1,before=cur(),t3=Math.floor(S.k.g*0.5),t2=Math.floor(S.k.g*0.8);
    P.stars[i]=Math.max(P.stars[i]||0,s);save();
    S.pend={fresh:S.L,unlock:(cur()>before&&S.L<LV)?S.L+1:0};
    $("tt").textContent="Cracked in "+S.hist.length+" guesses: "+"★".repeat(s)+"☆".repeat(3-s);
    $("tp").textContent="3 stars needs "+t3+" guesses or fewer, 2 stars needs "+t2+" or fewer. Your rating is saved.";
    S.next="map";$("go").textContent=S.pend.unlock?"Back to map":"Back to map";
    sfx("win");say(s===3?"Perfect! Three stars.":s===2?"Well done. Two stars.":"Cracked it. One star.");
  }else{
    sfx("lose");say("Out of guesses. Try again.");$("tt").textContent="Out of guesses";
    $("tp").textContent="The code was the row above. The next try uses a new code.";
    S.next="retry";$("go").textContent="Try a new code";
  }
}
$("go").addEventListener("click",function(){
  if(S.phase==="play")return submit();
  if(S.next==="retry")round();else leave();
});
$("clr").addEventListener("click",function(){if(S.phase==="play"){S.cur=[];draw()}});
$("back").addEventListener("click",leave);
function icons(){var t=P.sound?"🔊":"🔇";$("snd1").textContent=t;$("snd2").textContent=t}
["snd1","snd2"].forEach(function(id){$(id).addEventListener("click",function(){P.sound=!P.sound;save();icons();if(P.sound){ac();sfx("tap");say("Voice on.")}else if(window.speechSynthesis)speechSynthesis.cancel()})});
document.addEventListener("keydown",function(e){
  if($("game").hidden||!$("panel").hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;
  if(e.key==="Escape"){leave();return}
  if(S.phase==="play"){
    if(e.key>="1"&&e.key<="9"){var n=+e.key-1;if(n<S.k.col){add(n);e.preventDefault()}}
    else if(e.key==="Backspace"){S.cur.pop();draw();e.preventDefault()}
    else if(e.key==="Enter"&&t!=="BUTTON"&&S.cur.length===S.k.len){submit();e.preventDefault()}
  }else if(e.key==="Enter"&&t!=="BUTTON"&&(S.phase==="end"||S.phase==="result")){$("go").click();e.preventDefault()}
});
icons();
$("warn").hidden=CAN;syncTxt();initCloud();
function enc(){return"CL1-"+P.stars.map(function(x){return Math.max(1,Math.min(3,x||1))}).join("")}
function openP(){$("code").value=enc();$("pmsg").textContent="";$("rin").value="";$("panel").hidden=false}
$("saveBtn").addEventListener("click",openP);
$("pclose").addEventListener("click",function(){$("panel").hidden=true});
$("pcopy").addEventListener("click",function(){var c=$("code");c.select&&c.select();try{navigator.clipboard.writeText(c.value).then(function(){$("pmsg").textContent="Copied."},function(){document.execCommand("copy");$("pmsg").textContent="Copied."})}catch(e){try{document.execCommand("copy");$("pmsg").textContent="Copied."}catch(e2){$("pmsg").textContent="Select the code and copy it."}}});
$("prest").addEventListener("click",function(){
  var v=($("rin").value||"").trim(),n=[],m;
  if(m=v.match(/^CL1-([1-3]{1,30})$/i))n=m[1].split("").map(Number);
  else if(m=v.match(/^\d{1,2}$/)){var k=Math.min(+m[0],LV);for(var i=0;i<k;i++)n.push(1)}
  if(!n.length){$("pmsg").textContent="That code isn't valid.";return}
  var out=[];for(var j=0;j<Math.max(n.length,P.stars.length);j++)out.push(Math.max(n[j]||0,P.stars[j]||0));
  P.stars=out.slice(0,LV);save();$("panel").hidden=true;renderMap();
  var c=$("map").querySelector(".cur");if(c)c.scrollIntoView({block:"center"});
});
var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(!$("lobby").hidden&&!S.busy)renderMap()},150)});
showLobby();
})();

 
