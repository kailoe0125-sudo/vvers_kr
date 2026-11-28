import re,os
src=open(os.path.join(os.path.dirname(__file__),'..','studio','index.html'),encoding='utf-8').read()
def sec(i):
    m=re.search(r'<section id="%s"[^>]*>\s*<div class="wrap">(.*?)</div>\s*</section>'%i,src,re.S); assert m,i; return m.group(1).strip()
def L(en,ja,ko): return '<span class="en">%s</span><span class="ja">%s</span><span class="ko">%s</span>'%(en,ja,ko)
V='4'
CSS='https://kailoe0125-sudo.github.io/vvers_kr/site/vv.css?v='+V
JS='https://kailoe0125-sudo.github.io/vvers_kr/site/vv.js?v='+V
LANG='<div class="lang" role="group" aria-label="Language"><button type="button" data-set="en" aria-pressed="true">EN</button><button type="button" data-set="ja" aria-pressed="false">日本語</button><button type="button" data-set="ko" aria-pressed="false">한국어</button></div>'
def page(body):
    return ('<style>.vvx .ja,.vvx .ko{display:none}</style>\n<link rel="stylesheet" href="%s">\n<div class="vvx" data-lang="en">\n%s\n</div>\n<script src="%s"></script>\n'%(CSS,body.strip(),JS))
def pagehead(label,h1,lead):
    return '''<section class="pagehead"><div class="wrap">
  <div class="toprow"><p class="label"><b>V_VERS</b> · %s</p>%s</div>
  <h1>%s</h1>
  <p class="lead">%s</p>
</div></section>'''%(label,LANG,h1,lead)
def closing(n):
    return '''<section class="closing paper"><div class="wrap"><div class="vrow">
  <div class="head" style="margin:0"><p class="label"><b>%s</b> · Contact</p><h2>%s</h2></div>
  <div class="cta"><a class="btn primary" href="/62">%s</a><a class="btn" href="mailto:vvers.main@gmail.com">vvers.main@gmail.com</a></div>
</div></div></section>'''%(n,L('Tell us about your project','プロジェクトについてお聞かせください','어떤 프로젝트인지 들려주세요'),L('Start a project','相談する','문의하기'))

# ---------- HOME
hero=re.search(r'<section class="hero">\s*<div class="wrap">(.*?)</div>\s*</section>',src,re.S).group(1)
hero=hero.replace('<p class="label"><b>V_VERS</b> · Music Studio</p>','<div class="toprow"><p class="label"><b>V_VERS</b> · Music Studio</p>%s</div>'%LANG)
hero=hero.replace(' style="margin-top:24px"','').replace('href="#creators"','href="/services#creators"').replace('href="#studios"','href="/services#studios"')
work=sec('work').replace('src="ori-poster.jpg"','src="https://kailoe0125-sudo.github.io/vvers_kr/studio/ori-poster.jpg"')
work+='\n<div class="cta"><a class="btn primary" href="/WORKS">%s</a><a class="btn" href="/services">%s</a></div>'%(L('Listen to our work','作品を聴く','작업물 듣기'),L('Services and pricing','サービスと料金','서비스와 가격'))
tool='''<section class="closing"><div class="wrap"><div class="vrow">
  <div class="head" style="margin:0"><p class="label"><b>02</b> · Tool</p><h2>V_VISUALIZER</h2><p class="lead">%s</p></div>
  <div class="cta"><a class="btn" href="https://studio.vvers.com" target="_blank" rel="noopener">%s</a></div>
</div></div></section>'''%(L('A web tool that turns your track into a visualizer video.','楽曲をビジュアライザー動画にするWebツールです。','곡을 비주얼라이저 영상으로 만들어 주는 웹 도구입니다.'),L('Open V_VISUALIZER','V_VISUALIZERを開く','V_VISUALIZER 열기'))
home='<section class="hero"><div class="wrap">%s</div></section>\n<section><div class="wrap">%s</div></section>\n%s\n%s'%(hero,work,tool,closing('03'))

# ---------- ABOUT
why=re.search(r'(<div class="why">.*?</div>\s*</div>)\s*</div>\s*</section>',src,re.S)
why=re.search(r'<div class="why">.*?\n      </div>',src,re.S).group(0)
about=pagehead('About',L('A studio for characters, stories and worlds','キャラクターと物語、世界観のための音楽スタジオ','캐릭터와 이야기, 세계관을 위한 음악 스튜디오'),
  L('V_VERS is a music production studio making original songs and soundtracks for characters, stories, and worlds.','V_VERSは、キャラクター・物語・世界観のためのオリジナル曲とサウンドトラックを制作する音楽スタジオです。','V_VERS는 캐릭터와 이야기, 세계관을 위한 오리지널곡과 사운드트랙을 만드는 음악 제작 스튜디오입니다.'))
about+='''
<section><div class="wrap"><div class="split">
  <div class="head" style="margin:0"><p class="label"><b>01</b> · Studio</p><h2>%s</h2></div>
  <div class="prose">
    <p>%s</p>
    <p>%s</p>
    <p>%s</p>
    <dl class="sheet" style="font-size:16px;color:var(--ink);margin-top:14px">
      <dt>Producer</dt><dd>Kailoe</dd>
      <dt>Co-Producer</dt><dd>Wheely Jung</dd>
      <dt>%s</dt><dd>English · 한국어 · 日本語</dd>
      <dt>Contact</dt><dd><a href="mailto:vvers.main@gmail.com">vvers.main@gmail.com</a></dd>
    </dl>
  </div>
</div></div></section>
<section class="paper"><div class="wrap">
  <div class="head"><p class="label"><b>02</b> · Approach</p><h2>%s</h2></div>
  %s
</div></section>
<section class="band"><div class="wrap"><div class="vrow">
  <div><p class="label">Our original IP</p><h2>Starlight Melody</h2><p class="lead">%s</p></div>
  <a class="btn onink" href="http://starlightmelody.imweb.me" target="_blank" rel="noopener">%s</a>
</div></div></section>
%s'''%(
 L('Every project gets its own voice','作品ごとに、固有の声を','프로젝트마다 고유한 목소리를'),
 L('We work across VTubers, animation, games, and character-driven IPs, crafting music that gives each project its own voice and emotional identity.','VTuber、アニメ、ゲーム、キャラクターIPとご一緒し、作品ごとに固有の声と感情を音楽で形にします。','버튜버, 애니메이션, 게임, 캐릭터 IP와 함께 작업하며, 프로젝트마다 고유한 목소리와 감정을 음악으로 만듭니다.'),
 L('From powerful J-Rock and emotional band sound to subculture-inspired pop and cinematic BGM, we build music around the mood, concept, and narrative of each project.','力強いJ-ROCKやエモーショナルなバンドサウンドから、サブカルチャー系ポップ、シネマティックなBGMまで。作品の雰囲気・コンセプト・物語に合わせて楽曲を設計します。','힘 있는 J-ROCK과 감성적인 밴드 사운드부터 서브컬처 팝, 영화 같은 BGM까지, 프로젝트의 분위기와 콘셉트, 이야기에 맞춰 곡을 설계합니다.'),
 L('Our production covers composition and arrangement, delivering a complete music production experience from idea to final master.','作曲・編曲から最終マスターまで、アイデアが完成音源になるまでを一貫して制作します。','작곡과 편곡부터 최종 마스터까지, 아이디어가 완성된 음원이 될 때까지 한 흐름으로 제작합니다.'),
 L('Languages','対応言語','언어'),
 L('How we work','制作で大切にしていること','이렇게 작업합니다'),
 why,
 L('Starlight Melody is an original character music IP produced and operated by V_VERS. Through music, characters, and storytelling, the project explores how songs can build emotional connections with a world and its audience.','Starlight Melodyは、V_VERSが制作・運営するオリジナルのキャラクター音楽IPです。音楽・キャラクター・物語を通して、歌が世界観とファンをどう結びつけるかを探っています。','Starlight Melody는 V_VERS가 직접 제작하고 운영하는 오리지널 캐릭터 음악 IP입니다. 음악과 캐릭터, 이야기를 통해 노래가 세계관과 팬을 어떻게 이어 주는지 탐구합니다.'),
 L('Visit Starlight Melody','Starlight Melodyを見る','Starlight Melody 보기'),
 closing('03'))

# ---------- WORKS
listen=sec('listen')
listen=re.sub(r'<div class="head">.*?</div>\s*(?=<div class="tabs")','<div class="head"><p class="label"><b>01</b> · Listen</p><h2>%s</h2></div>\n'%L('Full tracks','フル楽曲','완곡'),listen,flags=re.S)
listen=listen.replace('src="ori-poster.jpg"','src="https://kailoe0125-sudo.github.io/vvers_kr/studio/ori-poster.jpg"').replace('data-audio="../audio/','data-audio="audio/')
REELS=['DaZT4ufvnTZ','DbVvPQdv-kF','DeObQPkBdi0','DcgdKtkPAbP','Dbm04z3vd2M','Dakd44kvWq3']
reels='\n'.join('    <div><blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/%s/" data-instgrm-version="14"><a href="https://www.instagram.com/reel/%s/" target="_blank" rel="noopener">Instagram Reel</a></blockquote></div>'%(r,r) for r in REELS)
works=pagehead('Works',L('Listen to our work','作品を聴く','작업물 듣기'),L('Tap any track to play it right here.','タップするとこのページで再生できます。','영상을 누르면 이 페이지에서 바로 재생됩니다.'))
works+='''
<section class="paper"><div class="wrap">
%s
</div></section>
<section><div class="wrap">
  <div class="head"><p class="label"><b>02</b> · Short pieces</p><h2>%s</h2><p class="lead">%s</p></div>
  <div class="reels">
%s
  </div>
  <div class="cta"><a class="btn" href="https://www.instagram.com/kailoe0125/" target="_blank" rel="noopener">%s</a><a class="btn" href="https://www.youtube.com/channel/UC_W-ai2WUEZnEIdrh1XoPyw" target="_blank" rel="noopener">%s</a></div>
</div></section>
%s'''%(listen,L('Short pieces','ショート作品','짧은 곡'),
 L('Short concept tracks posted on Kailoe’s Instagram.','KailoeのInstagramに投稿している短いコンセプト曲です。','Kailoe 인스타그램에 올린 짧은 컨셉 곡입니다.'),
 reels,L('More on Instagram','Instagramでもっと見る','인스타그램에서 더 보기'),L('More on YouTube','YouTubeでもっと見る','유튜브에서 더 보기'),closing('03'))

# ---------- SERVICES
svc=re.sub(r'^<div class="head">.*?</div>\s*','',sec('services'),flags=re.S)
def renum(html,n): return re.sub(r'<b>\d\d</b>','<b>%s</b>'%n,html,count=1)
services=pagehead('Services',L('What we make','制作できるもの','이런 음악을 만듭니다'),
  L('Original songs, cover backing tracks, BGM and soundtracks for VTubers, singers, animation and games. Written, arranged and mixed by the same composer.','VTuberさん・歌い手さんのオリジナル曲やカバー用オケから、アニメ・ゲームのBGM・サウンドトラックまで。作曲・編曲・ミックスまで同じ作曲家が一貫して制作します。','버튜버 · 가수의 오리지널곡과 커버 반주부터 애니메이션 · 게임의 BGM · 사운드트랙까지. 작곡 · 편곡 · 믹싱을 한 작곡가가 끝까지 맡습니다.'))
svc_only=re.search(r'<div class="svc">.*?\n      </div>',svc,re.S).group(0)
services+='''
<section><div class="wrap">
  <div class="head"><p class="label"><b>01</b> · Services</p><h2>%s</h2></div>
  %s
</div></section>
<section class="paper"><div class="wrap">%s</div></section>
<section id="pricing"><div class="wrap">%s</div></section>
%s'''%(L('For creators and for studios','クリエイターの方へ、制作会社の方へ','크리에이터와 제작사 모두'),svc_only,renum(sec('process'),'02'),renum(sec('pricing'),'03'),closing('04'))

out=os.path.join(os.path.dirname(__file__),'pages'); os.makedirs(out,exist_ok=True)
for n,b in [('home',home),('about',about),('works',works),('services',services)]:
    h=page(b); open(os.path.join(out,n+'.html'),'w',encoding='utf-8').write(h); print(n,len(h))
