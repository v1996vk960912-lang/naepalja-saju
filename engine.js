// 사주 계산 엔진 (lunar-javascript 위에 한국 기준 보정)
(function (root) {
  const L = root.LunarLib || (typeof require !== 'undefined' ? require('lunar-javascript') : null);
  const { Solar, Lunar } = L;

  const GAN_H = '甲乙丙丁戊己庚辛壬癸', GAN_K = '갑을병정무기경신임계';
  const ZHI_H = '子丑寅卯辰巳午未申酉戌亥', ZHI_K = '자축인묘진사오미신유술해';
  const g2k = c => GAN_K[GAN_H.indexOf(c)];
  const z2k = c => ZHI_K[ZHI_H.indexOf(c)];
  const GAN_EL = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
  const ZHI_EL = ['수', '토', '목', '목', '토', '화', '화', '토', '금', '금', '토', '수'];
  const ZHI_YANG = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0]; // 자=양(체) 기준
  const ANIMAL = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  const COLOR_NAME = { 목: '푸른', 화: '붉은', 토: '노란', 금: '흰', 수: '검은' };
  // 지장간 (여기 중기 본기)
  const HIDE = { 자: ['임', '계'], 축: ['계', '신', '기'], 인: ['무', '병', '갑'], 묘: ['갑', '을'], 진: ['을', '계', '무'], 사: ['무', '경', '병'], 오: ['병', '기', '정'], 미: ['정', '을', '기'], 신: ['무', '임', '경'], 유: ['경', '신'], 술: ['신', '정', '무'], 해: ['무', '갑', '임'] };
  const MAIN = z => HIDE[z][HIDE[z].length - 1];
  const GEN = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };
  const CTRL = { 목: '토', 토: '수', 수: '화', 화: '금', 금: '목' };
  const gi = g => GAN_K.indexOf(g), zi = z => ZHI_K.indexOf(z);

  function sipsung(dayGan, otherGan) {
    const a = gi(dayGan), b = gi(otherGan);
    const ea = GAN_EL[a], eb = GAN_EL[b], same = (a % 2) === (b % 2);
    if (ea === eb) return same ? '비견' : '겁재';
    if (GEN[ea] === eb) return same ? '식신' : '상관';
    if (CTRL[ea] === eb) return same ? '편재' : '정재';
    if (CTRL[eb] === ea) return same ? '편관' : '정관';
    if (GEN[eb] === ea) return same ? '편인' : '정인';
  }
  // 12운성
  const UN = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  const START = { 갑: '해', 병: '인', 무: '인', 경: '사', 임: '신', 을: '오', 정: '유', 기: '유', 신: '자', 계: '묘' };
  function unseong(gan, zhi) {
    const s = zi(START[gan]), z = zi(zhi), yang = gi(gan) % 2 === 0;
    const d = yang ? (z - s + 12) % 12 : (s - z + 12) % 12;
    return UN[d];
  }
  // 도시: [경도, 시간대]
  const K = 'Asia/Seoul';
  const CITIES = {
    '서울': [126.98, K], '부산': [129.08, K], '대구': [128.6, K], '인천': [126.7, K], '광주': [126.85, K], '대전': [127.38, K], '울산': [129.31, K], '세종': [127.29, K], '수원': [127.03, K], '성남': [127.14, K], '고양': [126.83, K], '용인': [127.18, K], '청주': [127.49, K], '전주': [127.15, K], '창원': [128.68, K], '포항': [129.37, K], '춘천': [127.73, K], '강릉': [128.9, K], '원주': [127.95, K], '천안': [127.15, K], '제주': [126.53, K], '서귀포': [126.56, K], '목포': [126.39, K], '여수': [127.66, K], '안동': [128.73, K], '진주': [128.08, K],
    '도쿄 일본': [139.69, 'Asia/Tokyo'], '오사카 일본': [135.5, 'Asia/Tokyo'], '후쿠오카 일본': [130.4, 'Asia/Tokyo'], '베이징 중국': [116.4, 'Asia/Shanghai'], '상하이 중국': [121.47, 'Asia/Shanghai'], '칭다오 중국': [120.38, 'Asia/Shanghai'], '선양 중국': [123.43, 'Asia/Shanghai'], '연길 중국': [129.5, 'Asia/Shanghai'], '홍콩': [114.17, 'Asia/Hong_Kong'], '타이베이 대만': [121.56, 'Asia/Taipei'], '싱가포르': [103.82, 'Asia/Singapore'], '방콕 태국': [100.5, 'Asia/Bangkok'], '하노이 베트남': [105.85, 'Asia/Ho_Chi_Minh'], '호찌민 베트남': [106.7, 'Asia/Ho_Chi_Minh'], '마닐라 필리핀': [120.98, 'Asia/Manila'], '자카르타 인도네시아': [106.85, 'Asia/Jakarta'], '쿠알라룸푸르 말레이시아': [101.69, 'Asia/Kuala_Lumpur'], '뉴델리 인도': [77.21, 'Asia/Kolkata'], '울란바토르 몽골': [106.92, 'Asia/Ulaanbaatar'], '블라디보스토크 러시아': [131.89, 'Asia/Vladivostok'], '알마티 카자흐스탄': [76.89, 'Asia/Almaty'], '타슈켄트 우즈베키스탄': [69.24, 'Asia/Tashkent'], '두바이 아랍에미리트': [55.27, 'Asia/Dubai'], '이스탄불 튀르키예': [28.98, 'Europe/Istanbul'], '모스크바 러시아': [37.62, 'Europe/Moscow'],
    '런던 영국': [-0.13, 'Europe/London'], '파리 프랑스': [2.35, 'Europe/Paris'], '베를린 독일': [13.4, 'Europe/Berlin'], '프랑크푸르트 독일': [8.68, 'Europe/Berlin'], '마드리드 스페인': [-3.7, 'Europe/Madrid'], '로마 이탈리아': [12.5, 'Europe/Rome'], '암스테르담 네덜란드': [4.9, 'Europe/Amsterdam'], '취리히 스위스': [8.54, 'Europe/Zurich'], '빈 오스트리아': [16.37, 'Europe/Vienna'], '스톡홀름 스웨덴': [18.07, 'Europe/Stockholm'],
    '뉴욕 미국': [-74.01, 'America/New_York'], '보스턴 미국': [-71.06, 'America/New_York'], '워싱턴 미국': [-77.04, 'America/New_York'], '애틀랜타 미국': [-84.39, 'America/New_York'], '마이애미 미국': [-80.19, 'America/New_York'], '시카고 미국': [-87.63, 'America/Chicago'], '댈러스 미국': [-96.8, 'America/Chicago'], '휴스턴 미국': [-95.37, 'America/Chicago'], '덴버 미국': [-104.99, 'America/Denver'], '피닉스 미국': [-112.07, 'America/Phoenix'], '로스앤젤레스 미국': [-118.24, 'America/Los_Angeles'], '샌프란시스코 미국': [-122.42, 'America/Los_Angeles'], '시애틀 미국': [-122.33, 'America/Los_Angeles'], '라스베이거스 미국': [-115.14, 'America/Los_Angeles'], '앵커리지 미국': [-149.9, 'America/Anchorage'], '호놀룰루 미국': [-157.86, 'Pacific/Honolulu'], '괌 미국': [144.79, 'Pacific/Guam'],
    '토론토 캐나다': [-79.38, 'America/Toronto'], '밴쿠버 캐나다': [-123.12, 'America/Vancouver'], '몬트리올 캐나다': [-73.57, 'America/Toronto'], '멕시코시티 멕시코': [-99.13, 'America/Mexico_City'], '상파울루 브라질': [-46.63, 'America/Sao_Paulo'], '부에노스아이레스 아르헨티나': [-58.38, 'America/Argentina/Buenos_Aires'],
    '시드니 호주': [151.21, 'Australia/Sydney'], '멜버른 호주': [144.96, 'Australia/Melbourne'], '브리즈번 호주': [153.03, 'Australia/Brisbane'], '퍼스 호주': [115.86, 'Australia/Perth'], '오클랜드 뉴질랜드': [174.76, 'Pacific/Auckland'], '카이로 이집트': [31.24, 'Africa/Cairo'], '요하네스버그 남아공': [28.05, 'Africa/Johannesburg'], '나이로비 케냐': [36.82, 'Africa/Nairobi']
  };
  // 시간대의 UTC 오프셋(분) 계산
  const fmtCache = {};
  function offsetAt(utcMs, tz) {
    const f = fmtCache[tz] || (fmtCache[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    const p = {}; for (const x of f.formatToParts(new Date(utcMs))) p[x.type] = x.value;
    return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - utcMs) / 60000);
  }
  function localToUtc(wallMs, tz) { let o = offsetAt(wallMs, tz); o = offsetAt(wallMs - o * 60000, tz); return { utc: wallMs - o * 60000, off: o }; }
  function stdOffset(y, tz) { return Math.min(offsetAt(Date.UTC(y, 0, 15), tz), offsetAt(Date.UTC(y, 6, 15), tz)); }

  // 시계 시각을 "가짜 UTC" Date로 다루며 분 단위 이동
  const mk = (y, m, d, h, mi) => new Date(Date.UTC(y, m - 1, d, h, mi));
  const parts = dt => [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), dt.getUTCHours(), dt.getUTCMinutes()];
  const addMin = (dt, m) => new Date(dt.getTime() + m * 60000);

  /**
   * opt: {cal:'solar'|'lunar'|'leap', y,m,d, h,mi (null이면 시간 모름), gender:'m'|'f', city, trueSolar:bool, yaja:bool}
   */
  function calc(opt) {
    let y = opt.y, m = opt.m, d = opt.d;
    if (opt.cal !== 'solar') {
      const lu = Lunar.fromYmd(y, opt.cal === 'leap' ? -m : m, d);
      const so = lu.getSolar(); y = so.getYear(); m = so.getMonth(); d = so.getDay();
    }
    const unknown = opt.h == null;
    const h = unknown ? 12 : opt.h, mi = unknown ? 0 : opt.mi;
    const [lon, tz] = CITIES[opt.city] || CITIES['서울'];
    const wall = mk(y, m, d, h, mi);
    const { utc, off } = localToUtc(wall.getTime(), tz);
    const std = stdOffset(y, tz);
    const dst = !unknown && off > std;
    // 절기 경계 판단용: 라이브러리 기준(UTC+8)
    const cst = new Date(utc + 480 * 60000);
    // 일주 시주용: 그 지역 표준시 (서머타임 제거), 진태양시면 경도 보정
    const localStd = new Date(utc + std * 60000);
    const local = opt.trueSolar ? new Date(utc + Math.round(lon * 4) * 60000) : localStd;
    const ecYM = Solar.fromYmdHms(...parts(cst), 0).getLunar().getEightChar();
    const ecDT = Solar.fromYmdHms(...parts(local), 0).getLunar().getEightChar();
    ecDT.setSect(opt.yaja ? 2 : 1);
    const P = s => ({ gan: g2k(s[0]), zhi: z2k(s[1]) });
    const pillars = { year: P(ecYM.getYear()), month: P(ecYM.getMonth()), day: P(ecDT.getDay()), time: unknown ? null : P(ecDT.getTime()) };
    const dg = pillars.day.gan;
    const decorate = (p, isDay) => p && ({
      ...p,
      ganEl: GAN_EL[gi(p.gan)], zhiEl: ZHI_EL[zi(p.zhi)],
      ganSS: isDay ? '일간' : sipsung(dg, p.gan),
      zhiSS: sipsung(dg, MAIN(p.zhi)),
      hide: HIDE[p.zhi], un: unseong(dg, p.zhi)
    });
    const cols = { time: decorate(pillars.time), day: decorate(pillars.day, true), month: decorate(pillars.month), year: decorate(pillars.year) };
    // 오행 분포 (천간+지지 8글자)
    const ohaeng = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
    const ssCount = {};
    for (const k of ['time', 'day', 'month', 'year']) {
      const c = cols[k]; if (!c) continue;
      ohaeng[c.ganEl]++; ohaeng[c.zhiEl]++;
      if (k !== 'day') ssCount[c.ganSS] = (ssCount[c.ganSS] || 0) + 1;
      ssCount[c.zhiSS] = (ssCount[c.zhiSS] || 0) + 1;
    }
    // 대운 (절기 기준 원국 = ecYM 시점, 성별 1남 0여)
    const yun = ecYM.getYun(opt.gender === 'm' ? 1 : 0);
    const startAge = { y: yun.getStartYear(), m: yun.getStartMonth(), d: yun.getStartDay() };
    const daewoon = yun.getDaYun().slice(1, 11).map(dy => {
      const gz = dy.getGanZhi(); const g = g2k(gz[0]), z = z2k(gz[1]);
      return { gan: g, zhi: z, startYear: dy.getStartYear(), startAge: dy.getStartYear() - y, ganSS: sipsung(dg, g), zhiSS: sipsung(dg, MAIN(z)), ganEl: GAN_EL[gi(g)], zhiEl: ZHI_EL[zi(z)] };
    });
    return { input: { ...opt, solar: { y, m, d }, dst }, cols, ilju: dg + pillars.day.zhi, ohaeng, ssCount, startAge, daewoon };
  }

  // 일진 (오늘)
  function todayPillar(date) {
    const dt = date || new Date();
    const k = new Date(dt.getTime() + 9 * 3600000);
    const ec = Solar.fromYmdHms(k.getUTCFullYear(), k.getUTCMonth() + 1, k.getUTCDate(), 12, 0, 0).getLunar().getEightChar();
    return { gan: g2k(ec.getDay()[0]), zhi: z2k(ec.getDay()[1]) };
  }

  // 궁합 규칙
  const GANHAP = ['갑기', '을경', '병신', '정임', '무계'];
  const YUKHAP = ['자축', '인해', '묘술', '진유', '사신', '오미'];
  const SAMHAP = ['신자진', '해묘미', '인오술', '사유축'];
  const CHUNG = ['자오', '축미', '인신', '묘유', '진술', '사해'];
  const WONJIN = ['자미', '축오', '인유', '묘신', '진해', '사술'];
  const pair = (list, a, b) => list.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
  const LIBPAIR = ['기사갑신','신미병오','임신정사','계유무진','병자신축','경진을유','계미무오','기축갑자','임진정유','무자계축'];
  function match(a, b) { // a,b: {gan,zhi}
    let score = 50; const why = [];
    if (pair(GANHAP, a.gan, b.gan)) { score += 20; why.push(`${a.gan}${b.gan} 천간합`); }
    const ea = GAN_EL[gi(a.gan)], eb = GAN_EL[gi(b.gan)];
    if (GEN[ea] === eb || GEN[eb] === ea) { score += 8; why.push(`${ea}${eb} 상생`); }
    if (CTRL[ea] === eb || CTRL[eb] === ea) { score -= 6; why.push(`${ea}${eb} 상극`); }
    if (pair(YUKHAP, a.zhi, b.zhi)) { score += 20; why.push(`${a.zhi}${b.zhi} 육합`); }
    else if (a.zhi !== b.zhi && SAMHAP.some(s => s.includes(a.zhi) && s.includes(b.zhi))) { score += 12; why.push(`${a.zhi}${b.zhi} 삼합`); }
    if (pair(CHUNG, a.zhi, b.zhi)) { score -= 20; why.push(`${a.zhi}${b.zhi} 충`); }
    if (pair(WONJIN, a.zhi, b.zhi)) { score -= 10; why.push(`${a.zhi}${b.zhi} 원진`); }
    // 세부 점수: 같은 큰 항목끼리도 순서가 갈리게
    if (ea === eb) score += 3;
    if (gi(a.gan) % 2 !== gi(b.gan) % 2) score += 2.2;
    const sup = (z, g) => { const ez = ZHI_EL[zi(z)], eg = GAN_EL[gi(g)]; return GEN[ez] === eg ? 2.6 : ez === eg ? 1.4 : CTRL[ez] === eg ? -1.8 : GEN[eg] === ez ? -0.6 : 0.3; };
    score += sup(b.zhi, a.gan) + sup(a.zhi, b.gan);
    const za = ZHI_EL[zi(a.zhi)], zb = ZHI_EL[zi(b.zhi)];
    if (GEN[za] === zb || GEN[zb] === za) score += 1.1; else if (za === zb) score += 0.5;
    if (LIBPAIR.includes(a.gan + a.zhi + b.gan + b.zhi) || LIBPAIR.includes(b.gan + b.zhi + a.gan + a.zhi)) score += 3.5;
    return { score: Math.round(Math.max(0, Math.min(100, score)) * 10) / 10, why };
  }
  const ALL60 = Array.from({ length: 60 }, (_, i) => ({ gan: GAN_K[i % 10], zhi: ZHI_K[i % 12] }));
  function bestMatches(me, n) {
    return ALL60.filter(x => !(x.gan === me.gan && x.zhi === me.zhi)).map(x => ({ ...x, ...match(me, x) })).sort((p, q) => q.score - p.score).slice(0, n || 6);
  }

  function relations(cols) {
    const ks = ['time', 'day', 'month', 'year'].filter(k => cols[k]); const out = [];
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) {
      const a = cols[ks[i]], b = cols[ks[j]];
      if (pair(GANHAP, a.gan, b.gan)) out.push({ a: ks[i], b: ks[j], t: a.gan + b.gan + ' 천간합', good: true });
      if (pair(YUKHAP, a.zhi, b.zhi)) out.push({ a: ks[i], b: ks[j], t: a.zhi + b.zhi + ' 육합', good: true });
      if (pair(CHUNG, a.zhi, b.zhi)) out.push({ a: ks[i], b: ks[j], t: a.zhi + b.zhi + ' 충', good: false });
      if (pair(WONJIN, a.zhi, b.zhi)) out.push({ a: ks[i], b: ks[j], t: a.zhi + b.zhi + ' 원진', good: false });
    }
    return out;
  }
  // 신살
  const SAM = { 인: '인오술', 오: '인오술', 술: '인오술', 신: '신자진', 자: '신자진', 진: '신자진', 사: '사유축', 유: '사유축', 축: '사유축', 해: '해묘미', 묘: '해묘미', 미: '해묘미' };
  const DOHWA = { 인오술: '묘', 신자진: '유', 사유축: '오', 해묘미: '자' };
  const YEOKMA = { 인오술: '신', 신자진: '인', 사유축: '해', 해묘미: '사' };
  const HWAGAE = { 인오술: '술', 신자진: '진', 사유축: '축', 해묘미: '미' };
  const HONG = { 갑: '오', 을: '오', 병: '인', 정: '미', 무: '진', 기: '진', 경: '술', 신: '유', 임: '자', 계: '신' };
  const YANGIN = { 갑: '묘', 병: '오', 무: '오', 경: '유', 임: '자' };
  const CHEONEUL = { 갑: '축미', 무: '축미', 경: '축미', 을: '자신', 기: '자신', 병: '해유', 정: '해유', 신: '인오', 임: '사묘', 계: '사묘' };
  const MUNCHANG = { 갑: '사', 을: '오', 병: '신', 정: '유', 무: '신', 기: '유', 경: '해', 신: '자', 임: '인', 계: '묘' };
  const BAEKHO = ['갑진', '을미', '병술', '정축', '무진', '임술', '계축'];
  const GOEGANG = ['경진', '경술', '임진', '임술', '무술'];
  const GWIMUN = ['자유', '축오', '인미', '묘신', '진해', '사술'];
  function shinsal(cols) {
    const ks = ['year', 'month', 'day', 'time'].filter(k => cols[k]);
    const dg = cols.day.gan, out = {};
    const add = (name, k, why) => { (out[name] = out[name] || []).push({ at: k, why }); };
    for (const base of ['year', 'day']) {
      const grp = SAM[cols[base].zhi];
      for (const k of ks) { if (k === base) continue; const z = cols[k].zhi;
        const bn = (base === 'year' ? '년지 ' : '일지 ') + cols[base].zhi + ' → ' + grp + ' 삼합 그룹 → ';
        if (z === DOHWA[grp]) add('도화살', k, bn + '도화 글자는 ' + z);
        if (z === YEOKMA[grp]) add('역마살', k, bn + '역마 글자는 ' + z);
        if (z === HWAGAE[grp]) add('화개살', k, bn + '화개 글자는 ' + z); }
    }
    for (const k of ks) { const z = cols[k].zhi, gz = cols[k].gan + z;
      if (HONG[dg] === z) add('홍염살', k, '일간 ' + dg + ' → 홍염 글자는 ' + z);
      if (YANGIN[dg] === z) add('양인살', k, '일간 ' + dg + ' → 양인 글자는 ' + z + ' (일간이 가장 센 자리)');
      if (CHEONEUL[dg].includes(z)) add('천을귀인', k, '일간 ' + dg + ' → 귀인 글자는 ' + CHEONEUL[dg].split('').join(' '));
      if (MUNCHANG[dg] === z) add('문창귀인', k, '일간 ' + dg + ' → 문창 글자는 ' + z);
      if (BAEKHO.includes(gz)) add('백호살', k, gz + '는 백호 일곱 기둥 중 하나');
      if (GOEGANG.includes(gz)) add('괴강살', k, gz + '는 괴강 다섯 기둥 중 하나'); }
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) if (pair(GWIMUN, cols[ks[i]].zhi, cols[ks[j]].zhi)) add('귀문관살', ks[j], cols[ks[i]].zhi + cols[ks[j]].zhi + '는 귀문 여섯 쌍 중 하나');
    // 중복 자리 정리
    for (const n in out) { const seen = new Set(); out[n] = out[n].filter(x => !seen.has(x.at) && seen.add(x.at)); }
    // 특별 판정
    const cnt = set => ks.filter(k => set.includes(cols[k].zhi)).length;
    const at = (n, p) => (out[n] || []).some(x => x.at === p);
    const len = n => (out[n] || []).length;
    const PN = { year: '년주', month: '월주', day: '일주', time: '시주' };
    const sp = {};
    const peach = cnt('자오묘유');
    if (len('도화살') && (at('도화살', 'day') || at('도화살', 'time') || len('도화살') >= 2) || peach >= 3)
      sp['도화살'] = { label: '찐 도화', rule: '인기 글자(도화)가 배우자 자리나 말년 자리에 있거나 2개 이상이면 붙어요', mine: `내 사주엔 도화 ${len('도화살')}개` };
    if (len('역마살')) {
      const yk = cnt('인신사해');
      const clash = (out['역마살']).some(x => ks.some(k => k !== x.at && pair(CHUNG, cols[x.at].zhi, cols[k].zhi)));
      if (clash) sp['역마살'] = { label: '마일리지 부자', rule: '움직임 글자(역마)가 내 사주 안의 다른 글자와 정면으로 부딪혀요. 부딪힌 힘에 멀리 튕겨 나가는 그림이라 가까운 이동보다 먼 이동이 잦아요', mine: `내 사주엔 역마 ${len('역마살')}개` };
      else if (at('역마살', 'day') || at('역마살', 'month') || len('역마살') >= 2 || yk >= 3) sp['역마살'] = { label: '프로 이사러', rule: '움직임 글자(역마)가 사회 자리나 배우자 자리에 있거나 2개 이상이면 붙어요', mine: `내 사주엔 역마 ${len('역마살')}개` };
    }
    if (len('화개살')) { const hg = cnt('진술축미'); if (at('화개살', 'day') || len('화개살') >= 2 || hg >= 3) sp['화개살'] = { label: '동굴 속 예술가', rule: '혼자만의 글자(화개)가 배우자 자리에 있거나 2개 이상이면 붙어요', mine: `내 사주엔 화개 ${len('화개살')}개` }; }
    if (at('홍염살', 'day')) sp['홍염살'] = { label: '연인 한정 필살기', rule: '은은한 매력 글자(홍염)가 배우자 자리에 있어서 그 매력이 연인 앞에서 제일 잘 드러나요', mine: '' };
    if (at('괴강살', 'day')) sp['괴강살'] = { label: '태생 보스', rule: '내 일주가 기 센 기둥 다섯 개(괴강) 중 하나예요. 괴강 중에서도 제일 세게 작동하는 자리예요', mine: '' };
    else if (len('괴강살') >= 2) sp['괴강살'] = { label: '보스 중의 보스', rule: '기 센 기둥(괴강)이 내 사주에 2개 이상 있어요', mine: `내 사주엔 괴강 ${len('괴강살')}개` };
    if (at('백호살', 'day')) sp['백호살'] = { label: '호랑이 엔진', rule: '내 일주가 힘 센 기둥 일곱 개(백호) 중 하나예요', mine: '' };
    if (len('양인살') >= 2) sp['양인살'] = { label: '쌍칼 장군', rule: '밀어붙이는 힘 글자(양인)가 2개 이상 있어요', mine: `내 사주엔 양인 ${len('양인살')}개` };
    if (at('귀문관살', 'day') || (out['귀문관살'] || []).some(x => x.why.includes(cols.day.zhi))) sp['귀문관살'] = { label: '촉 만렙', rule: '예민한 촉의 짝(귀문)이 속마음 자리인 일주와 엮여 있어요', mine: '' };
    if (len('천을귀인') >= 2) sp['천을귀인'] = { label: '인복 부자', rule: '도와주는 사람 글자(천을귀인)가 2개 이상 있어요', mine: `내 사주엔 귀인 ${len('천을귀인')}개` };
    if (at('문창귀인', 'day') || at('문창귀인', 'time')) sp['문창귀인'] = { label: '공부 머리 인증', rule: '공부 글자(문창)가 나 자신 자리나 말년 자리에 있어요', mine: '' };
    return { list: out, peach, special: sp, realDohwa: !!sp['도화살'] };
  }
  function solarDiff(city, y) { const c = CITIES[city]; if (!c) return null; return Math.round(c[0] * 4 - stdOffset(y || 2000, c[1])); }
  const api = { calc, relations, shinsal, solarDiff, todayPillar, match, bestMatches, sipsung, ANIMAL, COLOR_NAME, GAN_K, ZHI_K, GAN_EL, ZHI_EL, CITIES: Object.fromEntries(Object.entries(CITIES).map(([k,v])=>[k,v[0]])), elOfGan: g => GAN_EL[gi(g)], animalOf: z => ANIMAL[zi(z)] };
  if (typeof module !== 'undefined') module.exports = api; else root.Saju = api;
})(typeof window !== 'undefined' ? window : globalThis);
