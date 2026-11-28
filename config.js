/* =========================================================
   S&H 웰빙피트니스 - 센터 기본 정보 (여기만 고치면 전 페이지에 반영)
   빈 칸('')이거나 〔 〕로 된 항목은 대표님께 받은 뒤 채우면 됩니다.
   ========================================================= */
window.SH_CONFIG = {
  name: 'S&H 웰빙피트니스',
  nameEn: 'S&H WELL-BEING FITNESS',
  ceo: '〔대표자명〕',
  address: '〔주소〕',
  phone: '',                 // 예: '02-000-0000'  (입력하면 전화 버튼이 바로 연결됩니다)
  kakao: '',                 // 카카오톡 채널 채팅 주소, 예: 'https://pf.kakao.com/_xxxx/chat'
  naverMap: '',              // 네이버 지도 공유 주소
  instagram: '',             // 인스타그램 주소
  hours: '〔운영 시간〕',     // 예: '헬스·골프 24시간 / 데스크 평일 06:00~23:00'
  parking: '〔주차 안내〕',
  bizNo: '〔사업자등록번호〕',
  siteUrl: 'https://inusel.github.io/sh-wellbeing-fitness/'
};

(function () {
  const C = window.SH_CONFIG;
  const ph = v => !v || /〔/.test(v);
  function apply() {
    document.querySelectorAll('[data-cfg]').forEach(el => {
      const k = el.getAttribute('data-cfg');
      if (C[k] !== undefined && C[k] !== '') el.textContent = C[k];
      if (ph(C[k])) el.classList.add('ph');
    });
    const tel = C.phone ? 'tel:' + C.phone.replace(/[^0-9+]/g, '') : '#contact';
    document.querySelectorAll('[data-link="tel"]').forEach(a => a.setAttribute('href', tel));
    document.querySelectorAll('[data-link="kakao"]').forEach(a => {
      if (C.kakao) { a.href = C.kakao; a.target = '_blank'; a.rel = 'noopener'; } else a.href = '#contact';
    });
    document.querySelectorAll('[data-link="map"]').forEach(a => {
      if (C.naverMap) { a.href = C.naverMap; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; } else a.hidden = true;
    });
    document.querySelectorAll('[data-link="insta"]').forEach(a => {
      if (C.instagram) { a.href = C.instagram; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; } else a.hidden = true;
    });
    document.querySelectorAll('[data-cfg-phone]').forEach(el => { el.textContent = C.phone || '〔전화번호〕'; if (!C.phone) el.classList.add('ph'); });
    const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();

  // 모바일 메뉴
  document.addEventListener('click', e => {
    const b = e.target.closest('.menu-btn'); if (b) { document.body.classList.toggle('nav-open'); return; }
    if (e.target.closest('.nav a')) document.body.classList.remove('nav-open');
  });
  // 스크롤 등장 효과
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 }) : null;
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in')));
})();
