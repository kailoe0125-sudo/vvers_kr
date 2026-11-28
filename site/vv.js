/* V_VERS site behaviour for vvers.com code widgets: language switch, click-to-play YouTube, tabs, audio cards, Instagram embeds. */
(function(){
  if(window.__vvxInit) return; window.__vvxInit=true;
  var LANGS=['en','ja','ko'], BASE='https://kailoe0125-sudo.github.io/vvers_kr/';
  function all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
  var KEY='vvers_lang_pick';
  // English is the default for every visitor. Another language shows only when the visitor picked it (button) or the link asks for it (?lang=).
  function setLang(l,keep){
    all('.vvx').forEach(function(x){x.setAttribute('data-lang',l);x.setAttribute('lang',l);});
    all('.vvx .lang button').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-set')===l));});
    if(keep){try{localStorage.setItem(KEY,l);}catch(e){}}
  }
  function start(){
    var q=new URLSearchParams(location.search).get('lang'), saved=null;
    try{saved=localStorage.getItem(KEY);}catch(e){}
    if(LANGS.indexOf(q)>=0) setLang(q,true);
    else setLang(LANGS.indexOf(saved)>=0?saved:'en',false);
    all('.vvx .lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-set'),true);});});

    function vvAudio(box, src, title, peaks){
      var P='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>', S='<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
      var c=document.createElement('div'); c.className='vv-audio';
      c.innerHTML='<div class="vv-top"><span>Audio</span><span class="vv-dur"></span></div><div class="vv-wave" role="slider" aria-label="'+title+' seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"></div><div class="vv-bot"><button type="button" aria-label="Play '+title+'">'+P+'</button><span class="vv-time">0:00</span></div>';
      var w=c.querySelector('.vv-wave'), b=c.querySelector('button'), tm=c.querySelector('.vv-time'), du=c.querySelector('.vv-dur');
      var bars=String(peaks).split(',').map(function(v){var i=document.createElement('i');i.style.height=v+'%';w.appendChild(i);return i;});
      var a=new Audio(); a.preload='metadata'; a.src=src;
      function f(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
      function draw(){var r=a.duration?a.currentTime/a.duration:0,n=Math.round(r*bars.length);bars.forEach(function(x,k){x.classList.toggle('on',k<n);});tm.textContent=f(a.currentTime);w.setAttribute('aria-valuenow',Math.round(r*100));}
      a.addEventListener('loadedmetadata',function(){du.textContent=f(a.duration);});
      a.addEventListener('timeupdate',draw);
      a.addEventListener('play',function(){(window.__vvA||[]).forEach(function(o){if(o!==a)o.pause();});b.innerHTML=S;b.setAttribute('aria-label','Pause '+title);});
      a.addEventListener('pause',function(){b.innerHTML=P;b.setAttribute('aria-label','Play '+title);});
      a.addEventListener('ended',function(){a.currentTime=0;draw();});
      (window.__vvA=window.__vvA||[]).push(a);
      b.addEventListener('click',function(){a.paused?a.play():a.pause();});
      function seek(r){if(!a.duration){a.play();return;}a.currentTime=Math.min(.999,Math.max(0,r))*a.duration;draw();if(a.paused)a.play();}
      w.addEventListener('click',function(e){var R=w.getBoundingClientRect();seek((e.clientX-R.left)/R.width);});
      w.addEventListener('keydown',function(e){if(!a.duration)return;if(e.key==='ArrowRight'){a.currentTime=Math.min(a.duration,a.currentTime+5);draw();}else if(e.key==='ArrowLeft'){a.currentTime=Math.max(0,a.currentTime-5);draw();}});
      box.innerHTML=''; box.appendChild(c);
    }
    all('.vvx [data-audio]').forEach(function(m){ vvAudio(m, BASE+m.getAttribute('data-audio'), m.getAttribute('data-title')||'', m.getAttribute('data-peaks')); });

    all('.vvx [data-yt]').forEach(function(m){
      var id=m.getAttribute('data-yt'), t=m.getAttribute('data-title')||'';
      var b=document.createElement('button'); b.type='button'; b.className='play';
      b.style.backgroundImage='url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)';
      b.setAttribute('aria-label','Play '+t);
      b.addEventListener('click',function(){
        var f=document.createElement('iframe');
        f.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0';
        f.title=t; f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true;
        m.innerHTML=''; m.appendChild(f);
      });
      m.appendChild(b);
    });

    all('.vvx .tabs button').forEach(function(b){
      b.addEventListener('click',function(){
        all('.vvx .tabs button').forEach(function(x){x.setAttribute('aria-selected',String(x===b));});
        all('.vvx [data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==b.getAttribute('data-tab');});
      });
    });

    all('.vvx [data-copy]').forEach(function(b){
      b.addEventListener('click',function(){
        var v=b.getAttribute('data-copy'), done=function(){var o=b.innerHTML;b.textContent='OK';setTimeout(function(){b.innerHTML=o;},1400);};
        if(navigator.clipboard){navigator.clipboard.writeText(v).then(done,function(){});}
      });
    });

    if(document.querySelector('.vvx .instagram-media')){
      if(window.instgrm&&window.instgrm.Embeds){window.instgrm.Embeds.process();}
      else{var s=document.createElement('script');s.async=true;s.src='https://www.instagram.com/embed.js';document.body.appendChild(s);}
    }
    if(location.hash){var el=document.getElementById(location.hash.slice(1));if(el)setTimeout(function(){el.scrollIntoView();},300);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
