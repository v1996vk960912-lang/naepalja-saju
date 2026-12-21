// 궁합방: 관계별 상세 비교 (직접 작성)
window.COMPAT = {
  cats: { love: '연인', friend: '친구', work: '동료', family: '가족' },
  // 상대가 나에게 (상대 일간이 내 일간 기준 어떤 십성인지)
  ss: {
    비견: { love: '친구 같은 연인. 대등해서 편하지만 둘 다 잘 안 져줌', friend: '거울 같은 찐친. 취향이 비슷해서 말이 잘 통함', work: '같은 급 라이벌 겸 동료. 공 나누기가 숙제', family: '형제자매 같은 사이. 편한 만큼 서로 고집도 셈' },
    겁재: { love: '밀당 끝판왕. 자극적이지만 주도권 싸움 주의', friend: '같이 있으면 승부욕이 불타는 친구. 운동 게임 메이트로 최고', work: '실적 경쟁자. 붙여 놓으면 둘 다 성장함', family: '비교당하기 쉬운 사이. 각자 영역을 나누면 편해짐' },
    식신: { love: '내가 챙겨주고 싶은 사람. 맛집 데려가는 게 행복', friend: '같이 놀 때 제일 편하고 재밌는 친구', work: '내가 가르쳐주게 되는 후배 같은 동료', family: '내가 돌보는 쪽. 동생이나 자녀 같은 사이' },
    상관: { love: '나를 표현하게 만드는 사람. 같이 있으면 말이 많아짐', friend: '드립 티키타카 되는 친구', work: '내 아이디어를 튀게 해주는 파트너. 말 실수만 조심', family: '나도 모르게 잔소리하게 되는 상대' },
    편재: { love: '설레게 하는 사람. 내가 리드하고 싶어짐', friend: '같이 일 벌이기 좋은 친구', work: '같이 사업하면 판이 커지는 파트너', family: '내가 책임지고 싶은 가족' },
    정재: { love: '안정감을 주는 사람. 결혼 이야기가 자연스럽게 나옴', friend: '오래 가는 믿음직한 친구', work: '꼼꼼하게 내 일을 받쳐주는 사람', family: '살림과 돈 문제를 같이 챙기는 사이' },
    편관: { love: '강하게 끌리지만 휘둘리기 쉬운 사람', friend: '나를 단련시키는 쓴소리 친구', work: '압박 주는 상사나 갑. 버티면 확실히 성장', family: '엄한 어른. 무섭지만 결정적일 때 지켜줌' },
    정관: { love: '정석 연애 상대. 진지한 관계로 가기 쉬움', friend: '선을 지키는 반듯한 친구', work: '나를 인정해주는 상사', family: '기준을 세워주는 어른' },
    편인: { love: '묘하게 통하는 소울메이트. 대신 표현이 적음', friend: '새벽에 인생 얘기하는 친구', work: '영감을 주는 멘토. 실무는 내 몫', family: '나를 남다르게 이해해주는 가족' },
    정인: { love: '나를 보살펴주는 사람. 자꾸 기대고 싶어짐', friend: '고민 상담 1순위 친구', work: '나를 키워주는 사수', family: '엄마 같은 존재. 받기만 하지 않게 주의' }
  },
  // 일지끼리 (속마음 생활 궁합)
  zhi: {
    육합: { love: '생활 리듬이 맞아서 같이 살아도 편함', friend: '만나면 시간 가는 줄 모르는 사이', work: '말 안 해도 손발이 척척', family: '한집에 살아도 편안한 사이' },
    삼합: { love: '같은 꿈을 꾸는 커플', friend: '목표가 같은 동지', work: '프로젝트 팀으로 최고의 조합', family: '같은 방향을 보는 가족' },
    충: { love: '자극적이고 뜨거운데 싸움도 잦음. 거리 조절이 핵심', friend: '가끔 만나야 오래 가는 사이', work: '의견 충돌이 잦음. 역할을 딱 나누면 오히려 시너지', family: '부딪히지만 서로를 변화시키는 사이' },
    원진: { love: '이유 없이 서운한 날이 많음. 쌓아두지 말고 바로 말로 풀기', friend: '사소한 데서 거슬림. 적당한 거리가 약', work: '일하는 방식이 묘하게 안 맞음. 문서로 정리하면 해결', family: '가까워서 더 서운해지는 사이' },
    같음: { love: '속마음이 닮은 커플. 장점도 단점도 똑같아서 웃기고 답답함', friend: '같은 띠 기운끼리라 공감이 빠름', work: '일하는 스타일이 같아서 분업보다 협업이 맞음', family: '닮은꼴 가족' },
    없음: { love: '특별히 끌거나 부딪히지 않는 담백한 사이. 노력한 만큼 깊어짐', friend: '무난하고 편한 사이', work: '감정 없이 일 얘기만 하기 좋은 사이', family: '서로 간섭하지 않는 편안한 사이' }
  },
  role: {
    friend: { 목: ['기획러', '다음 약속과 여행을 먼저 잡는 사람'], 화: ['분위기 메이커', '조용한 방을 시끄럽게 만드는 사람'], 토: ['중재자', '싸움 나면 가운데서 정리하는 사람'], 금: ['총무', 'N분의 1 계산과 일정 정리를 맡는 사람'], 수: ['아이디어 뱅크', '엉뚱한데 결국 다들 따라가는 제안을 하는 사람'] },
    work: { 목: ['기획 담당', '새 프로젝트를 먼저 제안하는 사람'], 화: ['발표 담당', '회의 분위기를 살리고 앞에 서는 사람'], 토: ['조율 담당', '팀 사이를 오가며 일정을 맞추는 사람'], 금: ['마감 담당', '숫자와 일정을 끝까지 챙기는 사람'], 수: ['리서치 담당', '자료를 파고 새 방법을 찾아오는 사람'] },
    family: { 목: ['여행 추진러', '가족 여행과 외식을 먼저 꺼내는 사람'], 화: ['분위기 담당', '명절에 제일 시끄러운 사람'], 토: ['집안 기둥', '다들 결국 기대게 되는 사람'], 금: ['살림 총무', '돈과 경조사 일정을 챙기는 사람'], 수: ['속 깊은 상담사', '조용히 각자 얘기를 들어주는 사람'] },
    love: { 목: ['데이트 플래너', '다음 데이트 코스를 짜는 사람'], 화: ['표현 담당', '좋아하는 마음을 먼저 말하는 사람'], 토: ['안정 담당', '흔들릴 때 잡아주는 사람'], 금: ['현실 담당', '기념일과 돈 계획을 챙기는 사람'], 수: ['감성 담당', '새벽 대화를 여는 사람'] }
  },
  gradeOf(sc) { return sc >= 85 ? '운명급' : sc >= 70 ? '찰떡' : sc >= 55 ? '무난' : sc >= 40 ? '노력형' : '롤러코스터'; },
  EL: { 목: '나무', 화: '불', 토: '흙', 금: '쇠', 수: '물' },
  // 기운 흐름: 상대 사주 8글자가 나에게 충전 소모 압박 중 무엇인지
  flow(me, other) {
    const O = ['목', '화', '토', '금', '수'], A = O.indexOf(me.cols.day.ganEl);
    const f = { 충전: 0, 소모: 0, 압박: 0 };
    Object.entries(other.ohaeng).forEach(([e, n]) => { const i = O.indexOf(e);
      if (i === A || (i + 1) % 5 === A) f.충전 += n; else if ((A + 1) % 5 === i || (A + 2) % 5 === i) f.소모 += n; else f.압박 += n; });
    const tot = f.충전 + f.소모 + f.압박 || 1, top = Object.entries(f).sort((a, b) => b[1] - a[1])[0][0];
    const k = f.충전 - f.소모 >= 2 ? '흡수' : f.소모 - f.충전 >= 2 ? '빨림' : f.압박 >= tot / 2 ? '눌림' : '대등';
    return { f, tot, k };
  },
  flowTxt: {
    흡수: '옆에 있으면 내 배터리가 차오르는 사이 · 만나고 오면 오히려 힘이 남',
    빨림: '내가 주는 쪽 · 만나고 오면 기 빨리는 느낌 · 만나는 시간을 정해두면 편함',
    눌림: '나를 긴장하게 만드는 사람 · 자극은 되지만 오래 있으면 지침',
    대등: '주고받는 기운이 비슷한 사이 · 누구 한쪽이 지치지 않음'
  },
  // 분석
  analyze(me, other, cat) {
    const S = window.Saju, a = me.cols.day, b = other.cols.day;
    const toMe = S.sipsung(a.gan, b.gan), toThem = S.sipsung(b.gan, a.gan);
    const base = S.match(a, b);
    const YUK = ['자축', '인해', '묘술', '진유', '사신', '오미'], SAM = ['신자진', '해묘미', '인오술', '사유축'], CH = ['자오', '축미', '인신', '묘유', '진술', '사해'], WJ = ['자미', '축오', '인유', '묘신', '진해', '사술'];
    const pr = (L, x, y) => L.some(p => (p[0] === x && p[1] === y) || (p[0] === y && p[1] === x));
    let zk = '없음';
    if (a.zhi === b.zhi) zk = '같음'; else if (pr(YUK, a.zhi, b.zhi)) zk = '육합'; else if (pr(CH, a.zhi, b.zhi)) zk = '충'; else if (pr(WJ, a.zhi, b.zhi)) zk = '원진'; else if (SAM.some(s => s.includes(a.zhi) && s.includes(b.zhi))) zk = '삼합';
    const HAP = ['갑기', '을경', '병신', '정임', '무계'];
    const stems = c => ['year', 'month', 'day', 'time'].filter(k => c[k]).map(k => c[k].gan);
    const attract = [];
    if (pr(HAP, a.gan, b.gan)) attract.push(`내 일간 ${a.gan}과 상대 일간 ${b.gan}이 천간합`);
    else { stems(other.cols).forEach(g => { if (pr(HAP, a.gan, g) && !attract.length) attract.push(`내 일간 ${a.gan}과 상대 사주 속 ${g}가 천간합`); }); stems(me.cols).forEach(g => { if (pr(HAP, b.gan, g) && attract.length < 2) attract.push(`상대 일간 ${b.gan}과 내 사주 속 ${g}가 천간합`); }); }
    const fill = Object.keys(me.ohaeng).filter(e => !me.ohaeng[e] && other.ohaeng[e] >= 2);
    const fillBack = Object.keys(other.ohaeng).filter(e => !other.ohaeng[e] && me.ohaeng[e] >= 2);
    let score = base.score + fill.length * 6 + fillBack.length * 4 + (attract.length ? 4 : 0);
    score = Math.round(Math.max(5, Math.min(99, score)) * 10) / 10;
    const grade = this.gradeOf(score);
    const flow = this.flow(me, other), back = this.flow(other, me);
    return { toMe, toThem, zk, attract, fill, fillBack, score, grade, why: base.why, flow, back,
      t: { toMe: this.ss[toMe][cat], toThem: this.ss[toThem][cat], zhi: this.zhi[zk][cat] } };
  },
  group(list, cat) { // list: [{name, r}]
    const pairs = [];
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const A = this.analyze(list[i].r, list[j].r, cat); pairs.push({ a: list[i], b: list[j], s: A.score, A, me: i === 0 }); }
    pairs.sort((x, y) => y.s - x.s);
    const score = Math.round(pairs.reduce((t, p) => t + p.s, 0) / (pairs.length || 1) * 10) / 10;
    const tot = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 }; list.forEach(p => Object.entries(p.r.ohaeng).forEach(([k, v]) => tot[k] += v));
    const bat = list.map((p, i) => { let v = 0; list.forEach((q, j) => { if (i !== j) { const f = this.flow(p.r, q.r).f; v += f.충전 - f.소모; } }); return { name: p.name, v }; }).sort((a, b) => b.v - a.v);
    return { pairs, score, grade: this.gradeOf(score), tot, bat, roles: list.map(p => ({ name: p.name, el: p.r.cols.day.ganEl, role: this.role[cat][p.r.cols.day.ganEl] })) };
  }
};
