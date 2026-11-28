# Builds the Starlight Melody page fragments that the imweb code widgets load.
# Each imweb page holds one code widget:  <div class="slm" data-page="NAME"></div> + slm.css + slm.js
# slm.js fetches pages/NAME.html (Japanese and Korean blocks) and fills in the board lists.
import os
from sitedata import *

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pages')
NAVY, YEL, CREAM, MUTED, LINE, PALE = '#171A3A', '#FFE45C', '#FFFBEA', '#4A4E73', '#DCDDEA', '#C9CCF2'
EN = "font-family: 'Montserrat', sans-serif"
LOGO = "font-family: 'Zen Maru Gothic', 'Noto Sans KR', sans-serif; font-weight: 900"
WRAP = 'max-width: 1160px; margin: 0 auto'
URL = {'home': '/home', 'news': '/NEWS', 'music': '/MUSIC', 'story': '/STORY', 'characters': '/CHARACTERS', 'shop': '/SHOP', 'contact': '/CONTACT'}
L = 'ja'

def t(ja, ko):
    return ja if L == 'ja' else ko

def dot(name, size=12):
    return '<span style="width: %dpx; height: %dpx; border-radius: 50%%; background: %s; flex: none; display: inline-block"></span>' % (size, size, COLOR[name])

def vocal(names):
    return '<span style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; font-size: 13px; color: %s">%s</span>' % (
        MUTED, ''.join(dot(n) + '<span>' + n + '</span>' for n in names))

def head(title, sub):
    return '''<section style="%s; padding: 64px 24px 0; display: flex; flex-direction: column; gap: 8px">
<h1 style="margin: 0; %s; font-weight: 800; font-size: clamp(36px, 9vw, 56px); line-height: 1; letter-spacing: 0.02em; color: %s">%s</h1>
<p style="margin: 0; font-size: 16px; color: %s">%s</p>
</section>
''' % (WRAP, EN, NAVY, title, MUTED, sub)

def pill(text, url, solid=True, ext=True):
    tgt = ' target="_blank" rel="noopener"' if ext else ''
    if solid:
        return '<a href="%s"%s style="background: %s; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 15px; padding: 11px 22px; border-radius: 999px; text-align: center">%s</a>' % (url, tgt, NAVY, text)
    return '<a href="%s"%s style="background: #FFFFFF; color: %s; text-decoration: none; font-weight: 700; font-size: 15px; padding: 9px 22px; border-radius: 999px; border: 2px solid %s; text-align: center">%s</a>' % (url, tgt, NAVY, NAVY, text)

def ypill(text, url, attrs=''):
    return '<a href="%s"%s style="background: %s; color: %s; text-decoration: none; font-weight: 700; font-size: 16px; padding: 14px 26px; border-radius: 999px; text-align: center">%s</a>' % (url, attrs, YEL, NAVY, text)

def h2(text):
    return '<h2 style="margin: 0; %s; font-weight: 800; font-size: 28px; letter-spacing: 0.03em; color: %s; border-bottom: 2px solid %s; padding-bottom: 14px">%s</h2>' % (EN, NAVY, NAVY, text)

def jacket(h, alt, radius=14):
    return '<img src="%s" alt="%s" loading="lazy" width="640" height="640" style="display: block; width: 100%%; height: auto; aspect-ratio: 1 / 1; object-fit: cover; border-radius: %dpx; background: #2A2F63">' % (cover(h), alt, radius)

# ---------- pages ----------
def p_home():
    title, kind, names, aid, ch, _ = RELEASES[0]
    tiles = ''
    for label, key, sub in [('MUSIC', 'music', t('楽曲とMV、配信リンク', '곡과 MV, 스트리밍 링크')), ('STORY', 'story', t('小説を第1話から読む', '소설을 1화부터 읽기')),
                            ('CHARACTERS', 'characters', ''.join(dot(n, 14) for n in COLOR) + 'HEENA · SAKI · KAILRI')]:
        tiles += '''<a href="%s" style="min-height: 150px; border-radius: 16px; background: %s; border: 2px solid %s; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; text-decoration: none">
<span style="%s; font-weight: 800; font-size: 28px; letter-spacing: 0.03em">%s</span>
<span style="display: flex; gap: 8px; align-items: center; font-size: 14px; color: %s">%s</span>
</a>
''' % (URL[key], CREAM, NAVY, EN, label, MUTED, sub)
    return '''<section style="background: %s">
<div style="%s; padding: 64px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 32px 56px">
<a href="%s" target="_blank" rel="noopener" style="flex: 0 1 300px; min-width: 180px; display: block">%s</a>
<div style="flex: 1 1 360px; display: flex; flex-direction: column; gap: 12px; min-width: 0">
<span style="align-self: flex-start; background: %s; color: %s; %s; font-weight: 800; font-size: 13px; letter-spacing: 0.1em; padding: 5px 12px; border-radius: 6px">NEW SINGLE</span>
<h1 style="margin: 0; %s; font-size: clamp(28px, 3.4vw, 44px); line-height: 1.25; color: #FFFFFF">%s</h1>
<span style="display: flex; align-items: center; gap: 8px; color: %s; font-size: 16px">%sVocal HEENA · 2026 RELEASE</span>
<div style="display: flex; flex-wrap: wrap; gap: 10px; padding-top: 8px">%s%s%s</div>
</div>
</div>
</section>
<section style="%s; padding: 64px 24px 0; display: flex; flex-wrap: wrap; gap: 32px 56px">
<div style="flex: 0 1 200px; display: flex; flex-direction: column; gap: 6px">
<h2 style="margin: 0; %s; font-weight: 800; font-size: 40px; line-height: 1; letter-spacing: 0.02em; color: %s">NEWS</h2>
<span style="font-size: 14px; color: %s">%s</span>
<a href="%s" style="margin-top: 14px; font-weight: 700; font-size: 14px">%s</a>
</div>
<div data-slm-list="news" data-src="%s" data-limit="3" data-empty="%s" style="flex: 1 1 520px; display: flex; flex-direction: column; min-width: 0; border-top: 2px solid %s"></div>
</section>
<section style="%s; padding: 56px 24px 72px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">
%s</section>
''' % (NAVY, WRAP, album(aid), jacket(ch, title, 16), YEL, NAVY, EN, LOGO, t('「%s」配信中' % title, '「%s」 발매' % title), PALE, dot('HEENA', 14),
       ypill('Spotify', album(aid), ' target="_blank" rel="noopener"'),
       '<a href="%s" target="_blank" rel="noopener" style="color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 16px; padding: 12px 24px; border-radius: 999px; border: 2px solid #FFFFFF">Apple Music</a>' % APPLE,
       '<a href="%s" target="_blank" rel="noopener" style="color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 16px; padding: 12px 24px; border-radius: 999px; border: 2px solid #FFFFFF">YouTube</a>' % YOUTUBE,
       WRAP, EN, NAVY, MUTED, t('お知らせ', '공지'), URL['news'], t('すべて見る', '전체 보기'), URL['news'], t('お知らせはまだありません。', '아직 공지가 없습니다.'), NAVY, WRAP, tiles)

def p_news():
    return head('NEWS', t('お知らせ', '공지')) + '''<section style="%s; padding: 36px 24px 88px">
<div data-slm-list="news" data-src="%s" data-empty="%s" style="display: flex; flex-direction: column; border-top: 2px solid %s"></div>
</section>
''' % (WRAP, URL['news'], t('お知らせはまだありません。', '아직 공지가 없습니다.'), NAVY)

def p_music():
    rel = ''
    for title, kind, names, aid, ch, new in RELEASES:
        badge = '<span style="position: absolute; top: 12px; left: 12px; background: %s; color: %s; border-radius: 6px; padding: 3px 10px; %s; font-size: 12px; font-weight: 800; letter-spacing: 0.08em">NEW</span>' % (YEL, NAVY, EN) if new else ''
        rel += '<a href="%s" target="_blank" rel="noopener" style="display: flex; flex-direction: column; gap: 8px; text-decoration: none"><span style="position: relative; display: block">%s%s</span><span style="font-weight: 700; font-size: 18px">%s</span><span style="font-size: 13px; color: %s">%s</span>%s</a>\n' % (
            album(aid), jacket(ch, title), badge, title, MUTED, kind, vocal(names))
    songs = ''.join('''<a href="%s" target="_blank" rel="noopener" data-vocal="%s" style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; padding: 14px 4px; border-bottom: 1px solid %s; text-decoration: none; min-height: 44px">
<span style="%s; font-weight: 800; font-size: 14px; width: 28px; color: %s">%02d</span>
<span style="flex: 1 1 240px; font-size: 16px; font-weight: 500">%s</span>
%s
<span style="%s; font-size: 13px; color: %s; width: 40px; text-align: right">%s</span>
</a>
''' % (album(RELEASES[x[3]][3]), ','.join(x[1]), LINE, EN, MUTED, i + 1, x[0], vocal(x[1]), EN, MUTED, x[2]) for i, x in enumerate(TRACKS))
    chip = lambda key, label, bg: '<button type="button" data-slm-filter="%s" aria-pressed="%s" style="background: %s">%s</button>' % (key, 'true' if key == 'ALL' else 'false', bg, label)
    chips = chip('ALL', 'ALL', NAVY) + ''.join(chip(n, n, c) for n, c in COLOR.items())
    return head('MUSIC', t('物語とともに生まれる、スターライトメロディの楽曲たち。', '이야기와 함께 태어나는 스타라이트멜로디의 곡들.')) + '''<section style="%s; padding: 36px 24px 0; display: flex; flex-wrap: wrap; gap: 24px">
<div style="flex: 1.4 1 420px; min-width: 0"><iframe title="Spotify" src="https://open.spotify.com/embed/artist/%s?utm_source=generator" width="100%%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" style="display: block; border: 0; border-radius: 16px; background: %s"></iframe></div>
<div style="flex: 1 1 280px; border-radius: 16px; background: %s; padding: 24px; display: flex; flex-direction: column; gap: 12px">
<span style="%s; font-weight: 800; font-size: 13px; letter-spacing: 0.14em; color: #6B5A00">LISTEN</span>
%s%s%s
</div>
</section>
<section style="%s; padding: 72px 24px 0; display: flex; flex-direction: column; gap: 24px">
%s
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 28px 24px">
%s</div>
</section>
<section style="%s; padding: 72px 24px 80px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 2px solid %s; padding-bottom: 14px">
<h2 style="margin: 0; %s; font-weight: 800; font-size: 28px; letter-spacing: 0.03em; color: %s">ALL SONGS</h2>
<div class="slm-chips">%s</div>
</div>
<div style="display: flex; flex-direction: column">
%s</div>
</section>
''' % (WRAP, ARTIST_ID, NAVY, CREAM, EN, pill('Spotify', SPOTIFY), pill('Apple Music', APPLE, False), pill('YouTube', YOUTUBE, False),
       WRAP, h2('RELEASE'), rel, WRAP, NAVY, EN, NAVY, chips, songs)

def p_story():
    sh = lambda x: '<h2 style="margin: 0; %s; font-weight: 800; font-size: 24px; letter-spacing: 0.03em; color: %s; border-bottom: 2px solid %s; padding-bottom: 12px">%s</h2>' % (EN, NAVY, NAVY, x)
    src = t('/STORY', '/KR')
    lst = lambda lo, hi, empty: '<div data-slm-list="story" data-src="%s" data-min="%d" data-max="%d" data-empty="%s" style="display: flex; flex-direction: column"></div>' % (src, lo, hi, empty)
    return '''<div class="slm-listonly">
<section style="background: %s; color: #FFFFFF">
<div style="%s; padding: 64px 24px; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 620px">
<h1 style="margin: 0; %s; font-weight: 800; font-size: clamp(36px, 9vw, 56px); line-height: 1; letter-spacing: 0.02em; color: %s">STORY</h1>
<p style="margin: 6px 0 0; font-size: 17px; color: #E6E7F7">%s</p>
</div>
%s
</div>
</section>
<section style="%s; padding: 56px 24px 0; display: flex; flex-direction: column">%s%s</section>
<section style="%s; padding: 56px 24px 80px; display: flex; flex-direction: column">%s%s</section>
</div>
<div class="slm-postonly">
<section style="%s; padding: 28px 24px 0"><a href="%s" style="font-weight: 700; font-size: 15px">%s</a></section>
</div>
''' % (NAVY, WRAP, EN, YEL, t('ストーリー', '스토리'), ypill(t('第1話から読む', '1화부터 읽기'), URL['story'], ' data-slm-first="1"'),
       WRAP, sh('Season 1'), lst(1, 7, t('準備中です。', '준비 중입니다.')), WRAP, sh('Season 2'), lst(8, 99, t('日本語版は準備中です。', '준비 중입니다.')),
       WRAP, URL['story'], t('STORY 一覧へ', 'STORY 목록으로'))

def p_kr():
    # Sits on the old /KR page, which still holds the Korean episode board. Only shows while a post is open.
    return '<div class="slm-postonly"><section style="%s; padding: 28px 24px 0"><a href="%s" style="font-weight: 700; font-size: 15px">%s</a></section></div>\n' % (
        WRAP, URL['story'], t('STORY 一覧へ', 'STORY 목록으로'))

def p_characters():
    cards = ''
    for key, en, ja, ko, age, pos, img, soft, deep, lja, lko in CHARS:
        c = COLOR[key]
        lines = ''.join('<p style="margin: 0">%s</p>' % x for x in (lja if L == 'ja' else lko))
        cards += '''<article style="border-radius: 18px; overflow: hidden; border: 2px solid %s; display: flex; flex-direction: column; background: #FFFFFF">
<img src="%s" alt="%s" loading="lazy" width="1080" height="1350" style="display: block; width: 100%%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; background: %s">
<div style="background: %s; color: #FFFFFF; padding: 20px 22px; display: flex; flex-direction: column; gap: 6px">
<h2 style="margin: 0; %s; font-weight: 800; font-size: 30px; letter-spacing: 0.04em; line-height: 1.1; color: #FFFFFF">%s</h2>
<span style="font-size: 15px; font-weight: 700">%s</span>
</div>
<div style="padding: 18px 22px 24px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-wrap: wrap; gap: 6px 18px; %s; font-weight: 700; font-size: 13px; letter-spacing: 0.04em; color: %s"><span>Age : %s</span><span>Position : %s</span></div>
<div style="display: flex; flex-direction: column; gap: 8px; font-size: 15px; line-height: 1.85; color: %s">%s</div>
</div>
</article>
''' % (c, img, en, soft, c, EN, en, t(ja, ko), EN, deep, age, pos, NAVY, lines)
    return head('CHARACTERS', t('キャラクター', '캐릭터')) + '''<section style="%s; padding: 40px 24px 88px; display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; align-items: start">
%s</section>
''' % (WRAP, cards)

def p_shop():
    return head('SHOP', t('公式グッズ', '공식 굿즈')) + '''<section style="%s; padding: 36px 24px 96px">
<div style="border-radius: 18px; background: %s; border: 2px solid %s; padding: 56px 28px; display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center">
<span style="background: %s; color: %s; %s; font-weight: 800; font-size: 13px; letter-spacing: 0.14em; padding: 6px 14px; border-radius: 6px">COMING SOON</span>
<p style="margin: 0; %s; font-size: clamp(22px, 4vw, 32px); line-height: 1.4; color: %s">%s</p>
<p style="margin: 0; font-size: 16px; color: %s">%s</p>
</div>
</section>
''' % (WRAP, CREAM, NAVY, YEL, NAVY, EN, LOGO, NAVY, t('ただいま準備中です。', '지금 준비 중입니다.'), MUTED,
       t('スターライトメロディの世界を、あなたのそばに。', '스타라이트멜로디의 세계를, 당신 곁에.'))

def p_contact():
    return head('CONTACT', t('お問い合わせ', '문의')) + '''<section style="%s; padding: 28px 24px 12px">
<p style="margin: 0; max-width: 720px; font-size: 17px; line-height: 1.9; color: %s">%s</p>
</section>
''' % (WRAP, NAVY, t('スターライトメロディへのご質問、お仕事のご相談、コラボレーションのご連絡はこちらからお願いいたします。', '스타라이트멜로디에 대한 질문, 업무 상담, 협업 연락은 이곳으로 보내 주세요.'))

PAGES = {'home': p_home, 'news': p_news, 'music': p_music, 'story': p_story, 'kr': p_kr, 'characters': p_characters, 'shop': p_shop, 'contact': p_contact}

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, fn in PAGES.items():
        html = ''
        for lang in ('ja', 'ko'):
            L = lang
            html += '<div class="slm-%s" lang="%s">\n%s</div>\n' % (lang, lang, fn())
        open(os.path.join(OUT, name + '.html'), 'w', encoding='utf-8').write(html)
        print(name, len(html))
