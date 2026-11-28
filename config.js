/* =========================================================
   S&H 웰빙피트니스 - 센터 기본 정보 (여기만 고치면 전 페이지에 반영)
   〔 〕로 된 항목은 대표님께 받은 뒤 채우면 됩니다.
   ========================================================= */
window.SH_CONFIG = {
  name: 'S&H 웰빙피트니스',
  nameEn: 'S&H WELL-BEING FITNESS',
  ceo: '〔대표자명〕',
  address: '서울특별시 강남구 도곡로 204 지하1층',
  addressEn: 'B1, 204 Dogok-ro, Gangnam-gu, Seoul',
  phone: '02-578-5787',
  talk: 'https://talk.naver.com/profile/w40vhf',   // 네이버 톡톡 상담
  kakao: '',                                        // 카카오톡 채널 (있으면 입력)
  blog: 'https://blog.naver.com/snh5787',
  naverMap: 'https://map.naver.com/p/search/S%26H%20%EC%9B%B0%EB%B9%99%ED%9C%98%ED%8A%B8%EB%8B%88%EC%8A%A4',
  instagram: '',
  hours: '헬스·골프 24시간 연중무휴',
  hoursEn: 'Gym & Golf open 24 hours, 365 days',
  parking: '〔주차 안내〕',
  parkingEn: '〔Parking info〕',
  bizNo: '〔사업자등록번호〕',
  siteUrl: 'https://inusel.github.io/sh-wellbeing-fitness/'
};

(function () {
  const C = window.SH_CONFIG;
  const ph = v => !v || /〔/.test(v);
  function ext(a, url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; }
  function apply() {
    document.querySelectorAll('[data-cfg]').forEach(el => {
      const k = el.getAttribute('data-cfg');
      if (C[k] !== undefined && C[k] !== '') el.textContent = C[k];
      if (ph(C[k])) el.classList.add('ph');
    });
    const tel = C.phone ? 'tel:' + C.phone.replace(/[^0-9+]/g, '') : '#contact';
    document.querySelectorAll('[data-link="tel"]').forEach(a => a.setAttribute('href', tel));
    document.querySelectorAll('[data-link="talk"]').forEach(a => { if (C.talk) ext(a, C.talk); else if (C.kakao) ext(a, C.kakao); });
    document.querySelectorAll('[data-link="kakao"]').forEach(a => { if (C.kakao) ext(a, C.kakao); else a.hidden = true; });
    document.querySelectorAll('[data-link="map"]').forEach(a => { if (C.naverMap) ext(a, C.naverMap); else a.hidden = true; });
    document.querySelectorAll('[data-link="blog"]').forEach(a => { if (C.blog) ext(a, C.blog); else a.hidden = true; });
    document.querySelectorAll('[data-link="insta"]').forEach(a => { if (C.instagram) ext(a, C.instagram); else a.hidden = true; });
    document.querySelectorAll('[data-cfg-phone]').forEach(el => { el.textContent = C.phone || '〔전화번호〕'; if (!C.phone) el.classList.add('ph'); });
    const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();

  document.addEventListener('click', e => {
    const b = e.target.closest('.menu-btn'); if (b) { document.body.classList.toggle('nav-open'); return; }
    if (e.target.closest('.nav a')) document.body.classList.remove('nav-open');
    const g = e.target.closest('[data-zoom]');
    if (g) { e.preventDefault(); const bx = document.createElement('div'); bx.className = 'lb'; bx.innerHTML = '<img src="' + g.getAttribute('data-zoom') + '" alt=""><span>✕</span>'; bx.onclick = () => bx.remove(); document.body.appendChild(bx); }
  });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 }) : null;
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in')));
})();
