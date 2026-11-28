// 오늘의 밸런스 — 공용 조각 + 뒷면 컨셉 3개(피크닉 · 밤하늘 모빌 · 오락기). pics.js 다음에 불러온다
// 질문을 바꾸려면 아래 Q만 고치면 돼요(그림 PIC2는 탕수육용 샘플이라 다른 질문엔 맞지 않아요)
const SB = `<div class="sb"><span>9:41</span><span></span></div>`;
const HEAD = `<div class="head"><p class="title">오늘의 인연</p><p class="sched">매일 12시 · 15시 · 18시 · 21시, 두 명씩</p></div>`;
const Q = { text: '탕수육, 당신은?', a: '부먹', asub: '소스를 부어서', b: '찍먹', bsub: '소스에 찍어서', pa: 62, date: '11월 28일' };

// 라벨 저울 — 고르면 고른 쪽으로 기울고 그쪽 접시가 채워져요
const BAL = (pick) => {
  const t = pick === 'a' ? 'rotate(-14 8 5)' : pick === 'b' ? 'rotate(14 8 5)' : '';
  const da = pick === 'a' ? 'translate(.15 1.21)' : pick === 'b' ? 'translate(.15 -1.21)' : '';
  const db = pick === 'a' ? 'translate(-.15 -1.21)' : pick === 'b' ? 'translate(-.15 1.21)' : '';
  return `<svg class="bal" width="16" height="16" viewBox="0 0 16 16"><path d="M8 2.5v11M5 13.5h6" stroke="#39444D" stroke-width="1.5" stroke-linecap="round"/><path transform="${t}" d="M2.5 5h11" stroke="#39444D" stroke-width="1.5" stroke-linecap="round"/><path transform="${da}" d="M1.2 9.2 3 5l1.8 4.2a1.8 1.8 0 0 1-3.6 0z" fill="${pick === 'a' ? '#4E8AB0' : 'none'}" stroke="#4E8AB0" stroke-width="1.4" stroke-linejoin="round"/><path transform="${db}" d="M11.2 9.2 13 5l1.8 4.2a1.8 1.8 0 0 1-3.6 0z" fill="${pick === 'b' ? '#C78693' : 'none'}" stroke="#C78693" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
};

const pct = (k) => (k === 'a' ? Q.pa : 100 - Q.pa);
const res = (p, k) => (p ? `<span class="pct">${pct(k)}%</span>` : '');
const stamp = (p, k) => (p === k ? '<span class="stamp2">골랐어요</span>' : '');
const tip = (p, ask, done) => `<span class="tip2">${p ? done : ask}</span>`;

// 뒷면 — html(p)의 p는 '' (고르기 전) | 'a' | 'b'. data-pick 이 붙은 곳을 누르면 골라져요
const C = {
  b2: {
    name: '피크닉',
    html: (p) => `<div class="bk b2${p ? ' p' + p : ''}">
      <div class="memo"><p class="lbl2">${BAL(p)}오늘의 밸런스 · ${Q.date}</p><p class="qq">${Q.text}</p></div>
      ${['a', 'b'].map((k) => `<div class="pk ${k}" data-pick="${k}">${stamp(p, k)}<span class="ix tl">${k.toUpperCase()}<small>${k === 'a' ? '♠' : '♥'}</small></span><span class="ix br">${k.toUpperCase()}<small>${k === 'a' ? '♠' : '♥'}</small></span>${PIC2[k](72)}<span class="ans">${Q[k]}</span><span class="sb2">${Q[k + 'sub']}</span>${res(p, k)}</div>`).join('')}
      <span class="chip"><span>VS</span></span>
      ${tip(p, '마음에 드는 카드를 한 장 뽑아요', '같은 쪽 사람을 찾는 중…')}</div>`,
  },
  b3: {
    name: '밤하늘 모빌',
    html: (p) => `<div class="bk b3${p ? ' p' + p : ''}">${[[40, 120], [300, 96], [180, 34], [260, 300], [30, 330], [150, 420], [296, 430], [90, 70], [220, 140]].map(([x, y]) => `<i class="star" style="left:${x}px;top:${y}px"></i>`).join('')}<i class="moon"></i>
      <p class="lbl3">${BAL(p)}오늘의 밸런스 · ${Q.date}</p><p class="qq">${Q.text}</p><i class="rod"></i>
      ${['a', 'b'].map((k) => `<div class="pk ${k} sway" data-pick="${k}"><i class="str"></i><svg class="knot" viewBox="0 0 12 12"><path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12l-1.6-4.4L0 6l4.4-1.6z" fill="#fff"/></svg><div class="face2">${stamp(p, k)}<span class="mk3">${k.toUpperCase()}</span>${PIC2[k](70)}<span class="ans">${Q[k]}</span><span class="sb2">${Q[k + 'sub']}</span>${res(p, k)}</div></div>`).join('')}
      <span class="vs3">vs</span>
      ${tip(p, '마음이 가는 쪽을 눌러요', '같은 쪽 사람을 찾는 중…')}</div>`,
  },
  c2: {
    name: '오락기',
    html: (p) => `<div class="marq"><span class="st">★</span>오늘의 밸런스<span class="st">★</span><span class="dt">${Q.date}</span></div>
      <div class="scr"><p class="q"><em>Q.</em> ${Q.text}</p>
        ${['a', 'b'].map((k) => `<div class="pan ${k}" data-pick="${k}">${PIC2[k](60)}<b>${Q[k]}</b><small>${Q[k + 'sub']}</small>${p ? `<div class="pbar">${Array.from({ length: 10 }, (_, i) => `<i class="${i < Math.round(pct(k) / 10) ? 'on' : ''}"></i>`).join('')}</div><span class="pct">${pct(k)}%</span>` : ''}</div>`).join('')}
        <span class="vs">VS</span></div>
      <div class="ctrl"><span class="btn a" data-pick="a">A</span><span class="btn b" data-pick="b">B</span><p class="hint">${p ? '같은 쪽을 고른 사람을 찾고 있어요' : '화면이나 버튼을 눌러 골라요'}</p></div>`,
  },
};
