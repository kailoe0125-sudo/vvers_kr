# Real content for Starlight Melody, read from the live imweb site and the Spotify artist page (2026-11-28).
SPOTIFY = 'https://open.spotify.com/intl-ko/artist/2Ck0QKROI7uOCg6PYwlodm'
ARTIST_ID = '2Ck0QKROI7uOCg6PYwlodm'
APPLE = 'https://music.apple.com/us/artist/starlight-melody/1874628595'
YOUTUBE = 'https://www.youtube.com/@starlightmelody_official'
COLOR = {'HEENA': '#2F6FE4', 'SAKI': '#8B5E3C', 'KAILRI': '#CC2B32'}

def album(aid):
    return 'https://open.spotify.com/album/' + aid

def cover(h):
    return 'https://i.scdn.co/image/ab67616d0000b273' + h

# title, kind, vocals, album id, cover hash, newest?
RELEASES = [
    ('ハートチャージ100%', 'Single · 2026', ['HEENA'], '00T2KvpPM74EsC1623FfI9', '4fd3f540f2ba37f846d81304', True),
    ('Still Alive : 違う星', 'Single · 2026', ['KAILRI'], '7wrXipGWTcjsqx7Ar9vQ4C', '803cd14603c8759addff58a0', False),
    ('Start! Starlight Melody', 'EP · 2026', ['HEENA', 'SAKI', 'KAILRI'], '6WzRjsaTVroSO18A0tAK8e', '9611d2b4ce9b095eca8a61f1', False),
]
# title, vocals, length, album index
TRACKS = [
    ('ハートチャージ100%', ['HEENA'], '2:50', 0),
    ('違う星', ['KAILRI'], '4:20', 1),
    ('Still alive', ['KAILRI'], '3:28', 1),
    ('星と恋心', ['HEENA'], '3:36', 2),
    ('奇跡', ['SAKI'], '4:27', 2),
    ('今もこの場に', ['SAKI', 'HEENA'], '3:26', 2),
    ('今もこの場に - Acoustic ver', ['SAKI'], '2:14', 2),
    ('Starlight Melody', ['HEENA', 'SAKI', 'KAILRI'], '3:38', 2),
]
EP_JA = ['物語の始まり', 'サキ プロローグ', '都会の歌、運命の出会い', '奏でられなかったギター', '運命の糸', '恥ずかしい初めまして', 'スターライトメロディ']
EP_KO = ['이야기의 시작', '사키 프롤로그', '도시의 노래, 운명의 만남', '연주되지 않은 기타', '운명의 실', '쑥스러운 첫 인사', '스타라이트 멜로디']

# key, english name, ja reading, ko reading, age, position, image, soft bg, deep text, ja lines, ko lines
# Names follow the novel (EP.04, EP.07): real name カイン / 카인, stage name カイリ / 카일리.
# Fixes against the old page: さき -> サキ (katakana like the other names), カイ -> カイン (the old page dropped the ン).
CHARS = [
    ('HEENA', 'HEENA', 'ヒナ', '히나', '20', 'Guitar / Vocal / Piano', 'https://cdn.imweb.me/thumbnail/20260626/9fd45fda3e8f1.png', '#E6EEFD', '#1D4FB0',
     ['青い月明かりに包まれた村で育った、不思議な音の感覚を持つ少女。', 'ギターやピアノ、歌など、音に触れることを自然に愛している。', '夢の中で出会った少女の声に導かれ、人間界へと足を踏み入れる。',
      '少しマイペースだけれど、誰よりもまっすぐに音と向き合う、スターライトメロディのギター。'],
     ['푸른 달빛에 감싸인 마을에서 자란, 신비로운 음악적 감각을 가진 소녀.', '기타와 피아노, 노래 등 소리에 닿는 모든 순간을 자연스럽게 사랑한다.', '꿈속에서 만난 소녀의 목소리에 이끌려 인간계로 발을 들인다.',
      '조금은 마이페이스지만, 누구보다 솔직하게 음악과 마주하는 스타라이트 멜로디의 기타.']),
    ('SAKI', 'SAKI', 'サキ', '사키', '20', 'Vocal', 'https://cdn.imweb.me/thumbnail/20260627/be65c446eafdf.png', '#F3EAE2', '#6B4423',
     ['小さな田舎町で、ラジオから流れる歌に支えられて育った少女。', '人前に立つことは苦手だけれど、自分の歌で誰かの心を少しでも照らしたいと願っている。', '震える声でステージに立ったその日、彼女の運命は静かに動き出す。',
      '臆病だけれど逃げない、スターライトメロディのボーカル。'],
     ['작은 시골 마을에서 라디오에서 흘러나오는 노래에 기대어 자란 소녀.', '사람들 앞에 서는 건 서툴지만, 자신의 노래로 누군가의 마음을 조금이라도 비추고 싶어 한다.', '떨리는 목소리로 무대에 선 그날, 그녀의 운명은 조용히 움직이기 시작한다.',
      '겁은 많지만 도망치지 않는, 스타라이트 멜로디의 보컬.']),
    ('KAILRI', 'KAIL (KAILRI)', 'カイン（カイリ）', '카인（카일리）', '21', 'Bass', 'https://cdn.imweb.me/thumbnail/20260627/019ad2a7845ab.png', '#FBE7E8', '#9C1F25',
     ['明るく自由な言葉で空気を変える、スターライトメロディのベース。', 'ギターもベースも弾きこなす実力派で、音楽のことになると誰よりも感覚が鋭い。', 'いまでは有名になったバンド「Rock Glow」の初期メンバーだったが、ある出来事をきっかけにその場所を離れた。',
      '過去を軽く笑い飛ばしながらも、本当は誰よりも“楽しく音楽を続けること”を大切にしている。'],
     ['밝고 자유로운 말투로 분위기를 바꾸는, 스타라이트 멜로디의 베이스.', '기타와 베이스를 모두 다루는 실력파이며, 음악에 관해서는 누구보다 감각이 예리하다.', '지금은 유명해진 밴드 ‘Rock Glow’의 초창기 멤버였지만, 어떤 일을 계기로 그곳을 떠났다.',
      '과거를 가볍게 웃어넘기려 하지만, 사실 누구보다 ‘즐겁게 음악을 계속하는 것’을 소중히 여긴다.']),
]
