/* 리틀스타 사이트 공통 — 사업자 정보·메뉴·푸터는 여기만 고치면 모든 페이지에 반영돼요.
   빈 칸("")으로 두면 화면에 표시되지 않아요. */
const LS = {
  company: "리틀스타",
  ceo: "이창형",
  email: "fifo@kakao.com",
  bizNo: "364-18-02514",                 // 사업자등록번호
  mailOrderNo: "제2026-서울동대문-2059호", // 통신판매업 신고번호
  gameReg: "",                           // 게임제작업 등록번호 (선택)
  address: "서울특별시 동대문구 이문로 150", // 사업장 주소
  formspreeId: "mljnrrzd"                     // 1:1 문의 접수용 Formspree 폼 ID (예: "xyzabcde"). 비워 두면 메일 앱으로 보내져요.
};

{
  const STAR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3.4 9.6L29 16l-9.6 3.4L16 29l-3.4-9.6L3 16l9.6-3.4z" fill="#ff9cc0"/><circle cx="25.5" cy="6.5" r="2" fill="#fff7ee"/></svg>';
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // 상단 메뉴
  const nav = document.getElementById('nav');
  if (nav) {
    const r = nav.dataset.root || '', page = nav.dataset.page || '';
    const items = [['games', '게임', r + 'index.html#games'], ['edu', '교육 앱', r + 'index.html#edu'], ['notice', '공지사항', r + 'notice/'], ['studio', '스튜디오', r + 'index.html#studio'], ['support', '고객지원', r + 'support/']];
    nav.className = 'nav' + (nav.dataset.solid ? ' always' : '');
    nav.innerHTML = `<div class="wrap"><a class="logo" href="${r}index.html">${STAR}리틀스타</a>
      <button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false">☰</button>
      <nav aria-label="주 메뉴">${items.map(([k, t, h]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div>`;
    const btn = nav.querySelector('.menu-btn');
    btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o) });
    nav.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false) }));
    const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // 푸터
  const f = document.getElementById('footer');
  if (f) {
    const r = f.dataset.root || '';
    const biz = [['상호', LS.company], ['대표', LS.ceo], ['사업자등록번호', LS.bizNo], ['통신판매업 신고번호', LS.mailOrderNo], ['게임제작업 등록번호', LS.gameReg], ['주소', LS.address], ['이메일', LS.email]]
      .filter(([, v]) => v).map(([k, v]) => `<span>${esc(k)} ${esc(v)}</span>`).join('');
    f.innerHTML = `<div class="wrap">
      <div><a class="logo" href="${r}index.html">${STAR}리틀스타</a><div class="biz">${biz}</div></div>
      <div><h4>게임</h4><nav><a href="${r}games/fantasy.html">판타지 랜덤디펜스</a><a href="${r}index.html#gemtd">보석타워 디펜스</a><a href="${r}index.html#hamster">햄스터 목숨은 9개</a><a href="${r}index.html#era">시대 서바이버</a><a href="${r}index.html#isekai">이세계 체납징수관</a></nav><h4 class="sub">교육 앱</h4><nav><a href="${r}index.html#wingbot">유아 학습앱 with 윙봇</a></nav></div>
      <div><h4>고객지원</h4><nav><a href="${r}notice/">공지사항</a><a href="${r}support/">1:1 문의</a><a href="mailto:${esc(LS.email)}">${esc(LS.email)}</a></nav></div>
      <div><h4>정책</h4><nav><a href="${r}privacy/fantasy.html">판타지 랜덤디펜스 개인정보처리방침</a><a href="${r}privacy/gemtd.html">보석타워 디펜스 개인정보처리방침</a><a href="${r}privacy/hamster9.html">햄스터 목숨은 9개 개인정보처리방침</a><a href="${r}privacy/era.html">시대 서바이버 개인정보처리방침</a><a href="${r}privacy/isekai.html">이세계 체납징수관 개인정보처리방침</a><a href="${r}privacy/wingbot.html">유아 학습앱 with 윙봇 개인정보처리방침</a></nav></div>
      <p class="copy">© ${new Date().getFullYear()} ${esc(LS.company)}. All rights reserved. 게임 이미지와 영상의 저작권은 리틀스타에 있어요.</p></div>`;
  }
  for (const el of document.querySelectorAll('[data-email]')) { el.textContent = LS.email; if (el.tagName === 'A') el.href = 'mailto:' + LS.email }

  // 첫 화면 별 반짝임
  const cv = document.getElementById('sky');
  if (cv) {
    const ctx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    const size = () => {
      const d = devicePixelRatio || 1; cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      stars = Array.from({ length: Math.round(cv.clientWidth * cv.clientHeight / 9000) }, () => ({ x: Math.random() * cv.clientWidth, y: Math.random() * cv.clientHeight * .7, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, s: Math.random() * .02 + .006 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
      for (const s of stars) { s.p += s.s; ctx.globalAlpha = .25 + .75 * Math.abs(Math.sin(s.p)); ctx.fillStyle = s.r > 1.2 ? '#ffc4da' : '#fff7ee'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill() }
      if (!still) requestAnimationFrame(draw);
    };
    const skyRO = new ResizeObserver(() => { size(); if (still) draw() }); skyRO.observe(cv); size(); draw();
  }
}
