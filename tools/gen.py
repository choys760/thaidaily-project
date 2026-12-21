"""content/*.txt (간단한 대본 형식) → 발음/성조 자동 생성 → data.js
대본 형식:
  # 5 | 주차 제목 | 주차 목표
  ## 장면 제목 | 아이콘
  m 단어 단어 , 단어 ครับ ? = 한국어 뜻      (m=나, y=상대, ','=태국어 띄어쓰기, '?'=질문)
"""
import re, sys, json, glob, unicodedata, tltk

TONE = {'1':'M','2':'L','3':'F','4':'H','5':'R'}
OVR = {  # 자주 쓰는 단어 고정 (tltk 보정)
 'ครับ':[('크랍','khrap','H')], 'ค่ะ':[('카','kha','F')], 'คะ':[('카','kha','H')],
 'ผม':[('폼','phom','R')], 'นะ':[('나','na','H')], 'ก็':[('꺼','kaw','F')],
 'มิเตอร์':[('미','mi','H'),('떠','toe','F')],
 'ไหม':[('마이','mai','R')], 'ไม๊':[('마이','mai','H')],
 'เหรอ':[('르','roe','R')], 'จ้ะ':[('짜','ja','F')], 'ป่ะ':[('빠','pa','L')],
 'มินจุน':[('민','min','M'),('쭌','jun','M')], 'สติกเกอร์':[('싸','sa','L'),('띡','tik','L'),('꺼','koe','F')],
 'สิบห้า':[('씹','sip','L'),('하','haa','F')], 'อุดหู':[('웃','ut','L'),('후','huu','R')],
 'เอกซเรย์':[('엑','ek','L'),('싸','sa','L'),('레','ree','M')],
 'โอเค':[('오','oo','M'),('케','khee','M')], 'ไลน์':[('라이','lai','M')],
}

INIT = ['kʰr','kʰl','kʰw','pʰr','pʰl','tʰr','kr','kl','kw','pr','pl','tr','bl','br','fr','fl','dr',
        'kʰ','pʰ','tʰ','cʰ','k','p','t','c','b','d','m','n','ŋ','r','l','s','h','f','w','j','ʔ']
CJ = {'k':'ㄲ','kʰ':'ㅋ','p':'ㅃ','pʰ':'ㅍ','t':'ㄸ','tʰ':'ㅌ','c':'ㅉ','cʰ':'ㅊ','b':'ㅂ','d':'ㄷ','m':'ㅁ','n':'ㄴ',
      'r':'ㄹ','l':'ㄹ','s':'ㅆ','h':'ㅎ','f':'ㅍ','ʔ':'ㅇ','ŋ':'ㅇ','w':'ㅇ','j':'ㅇ'}
CR = {'kʰ':'kh','pʰ':'ph','tʰ':'th','cʰ':'ch','c':'j','ŋ':'ng','ʔ':'','j':'y'}
# 모음: (기본, w-, j-) 중성
VJ = {'a':'ㅏㅘㅑ','i':'ㅣㅟㅣ','ɯ':'ㅡㅢㅡ','u':'ㅜㅜㅠ','e':'ㅔㅞㅖ','ɛ':'ㅐㅙㅒ','o':'ㅗㅗㅛ','ᴐ':'ㅓㅝㅕ','ɔ':'ㅓㅝㅕ','ɤ':'ㅓㅝㅕ'}
VR = {'a':('a','aa'),'i':('i','ii'),'ɯ':('ue','ue'),'u':('u','uu'),'e':('e','ee'),'ɛ':('ae','ae'),'o':('o','oo'),'ᴐ':('aw','aw'),'ɔ':('aw','aw'),'ɤ':('oe','oe')}
FJ = {'m':'ㅁ','n':'ㄴ','ŋ':'ㅇ','p':'ㅂ','t':'ㅅ','k':'ㄱ'}
FR = {'m':'m','n':'n','ŋ':'ng','p':'p','t':'t','k':'k'}

L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
T = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ']
def H(c,v,f=''): return chr(0xAC00 + (L.index(c)*21 + V.index(v))*28 + T.index(f))

def syl(s):
    m = re.match(r'^(.*?)([1-5])$', s)
    if not m: raise ValueError(s)
    body, tone = m.group(1), TONE[m.group(2)]
    ini = next((i for i in INIT if body.startswith(i)), '')
    rest = body[len(ini):]
    mv = re.match(r'^(iːa|ia|ɯːa|ɯa|uːa|ua|[aiɯueɛoᴐɔɤ]ː?)(.*)$', rest)
    if not mv: raise ValueError(s)
    vow, fin = mv.group(1), mv.group(2)
    long_ = 'ː' in vow; vb = vow.replace('ː','')
    # 초성 처리
    pre = []; c = ini; glide = 0; first_extra = ''
    if len(ini) > 1 and ini not in CJ:
        head, tail = ini[:-1], ini[-1]
        if tail == 'w': c = head; glide = 1
        elif tail == 'r': pre.append(H(CJ[head],'ㅡ')); c = 'r'
        elif tail == 'l': pre.append(H(CJ[head],'ㅡ','ㄹ')); c = 'l'
    if ini == 'w': glide = 1
    if ini == 'j': glide = 2
    blocks = list(pre)
    if ini == 'ŋ': blocks.append('응')
    cj = CJ.get(c, 'ㅇ')
    f = fin
    if vb in ('ia','ɯa','ua'):
        v1 = {'ia':'ㅣ','ɯa':'ㅡ','ua':'ㅜ'}[vb]
        blocks.append(H(cj, v1))
        if vb == 'ia':
            if f == 'w': blocks += ['여','우']
            elif f == 'j': blocks += ['야','이']
            else: blocks.append(H('ㅇ','ㅑ',FJ.get(f,'')))
        elif vb == 'ɯa':
            if f == 'j': blocks += ['어','이']
            else: blocks.append(H('ㅇ','ㅏ',FJ.get(f,'')))
        else:
            if f == 'j': blocks += ['어','이']
            else: blocks.append(H('ㅇ','ㅓ',FJ.get(f,'')))
    else:
        vj = VJ[vb][glide]
        if f in FJ: blocks.append(H(cj, vj, FJ[f]))
        else:
            blocks.append(H(cj, vj))
            if f == 'j' and vb != 'i': blocks.append('이')
            elif f == 'w': blocks.append('오' if vb == 'a' else '우')
    kor = ''.join(blocks)
    # 로마자
    r_ini = ''.join(CR.get(x, x) for x in ([ini] if ini in CJ else [ini[:-1], ini[-1]])) if ini else ''
    if ini in ('kʰw','kʰr','kʰl','pʰr','pʰl','tʰr'): r_ini = CR[ini[:2]] + ini[2:]
    if vb in ('ia','ɯa','ua'): rv = {'ia':'ia','ɯa':'uea','ua':'ua'}[vb]
    else: rv = VR[vb][1 if long_ else 0]
    if f == 'j': rf = 'y' if vb in ('ua','ɯa') else 'i'
    elif f == 'w': rf = 'o' if vb in ('a','ia') else 'w'
    else: rf = FR.get(f, '')
    if vb in ('ᴐ','ɔ') and f == 'j': rv, rf = 'o', 'i'
    rom = (r_ini + rv + rf) or 'a'
    return (kor, rom, tone)

def word(w):
    if w in OVR: return OVR[w]
    if w.endswith('ๆ') and len(w) > 1:
        b = word(w[:-1]); return b + b
    ipa = tltk.nlp.th2ipa(w).replace('<s/>','').strip()
    if ipa.endswith('.') or not re.search(r'[1-5]$', ipa): raise ValueError('tltk failed: '+w)
    parts = [p for p in re.split(r'[.\s]+', ipa) if p]
    if not parts: raise ValueError('no ipa: '+w)
    return [syl(p) for p in parts]

def parse_line(raw):
    who, rest = raw.split(' ', 1)
    thai_part, ko = rest.split(' = ', 1)
    toks = thai_part.split()
    q = 0
    if toks and toks[-1] == '?': q = 1; toks = toks[:-1]
    disp = ''; groups = []; prev = None
    for t in toks:
        if t == ',': disp += ' '; continue
        if t == 'ๆ': disp += 'ๆ'; groups.append(prev); continue
        disp += t; prev = word(t); groups.append(prev)
    pron = ' / '.join(' '.join('|'.join(s) for s in g) for g in groups)
    line = ['me' if who == 'm' else 'you', disp, ko.strip(), pron]
    if q: line.append(1)
    return line

def build(files):
    weeks = []; errs = []
    for fn in files:
        for n, raw in enumerate(open(fn, encoding='utf-8'), 1):
            raw = raw.rstrip('\n').strip()
            if not raw or raw.startswith('//'): continue
            try:
                if raw.startswith('## '):
                    t, ic = [x.strip() for x in raw[3:].split('|')]
                    wk = weeks[-1]; wk['scenes'].append({'id': f"w{wk['week']}s{len(wk['scenes'])+1}", 'title': t, 'icon': ic, 'lines': []})
                elif raw.startswith('# '):
                    no, t, g = [x.strip() for x in raw[2:].split('|')]
                    weeks.append({'week': int(no), 'title': t, 'goal': g, 'scenes': []})
                else:
                    weeks[-1]['scenes'][-1]['lines'].append(parse_line(raw))
            except Exception as e:
                errs.append(f'{fn}:{n}: {e} :: {raw}')
    return weeks, errs

if __name__ == '__main__':
    weeks, errs = build(sorted(glob.glob('/home/claude/gen/content/*.txt')))
    for e in errs: print('ERR', e)
    json.dump(weeks, open('/home/claude/gen/new_weeks.json','w'), ensure_ascii=False)
    print('weeks', len(weeks), 'scenes', sum(len(w['scenes']) for w in weeks), 'lines', sum(len(s['lines']) for w in weeks for s in w['scenes']))
