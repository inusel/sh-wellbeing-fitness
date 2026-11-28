/* =========================================================
   S&H 웰빙피트니스 - 트레이너 12명 정보
   이름·사진을 받으면 아래 각 항목만 채우면 목록과 상세 페이지에 자동 반영됩니다.
   - photo : 'img/trainers/01.jpg' 처럼 사진 경로 (세로 3:4 권장)
   - cat   : 'pt' (헬스 PT) / 'golf' (골프) / 'stretch' (P스트레칭) / 'team' (팀 트레이닝)
             하나라도 채우면 목록 위에 분야별 필터 버튼이 나타납니다.
   ========================================================= */
window.SH_TRAINERS = Array.from({ length: 12 }, (_, i) => ({
  no: String(i + 1).padStart(2, '0'),
  name: '〔트레이너 이름〕',
  nameEn: '〔Trainer Name〕',
  role: '〔담당 분야〕',          // 예: 헬스 PT 팀장 / 골프 프로 / 스트레치뱅 테라피스트
  roleEn: '〔Role〕',
  cat: '',                        // 'pt' | 'golf' | 'stretch' | 'team'
  photo: '',                      // 예: 'img/trainers/01.jpg'
  quote: '〔회원님께 드리는 한마디〕',
  tags: ['〔전문 분야 1〕', '〔전문 분야 2〕'],
  specialties: ['〔전문 분야 1〕', '〔전문 분야 2〕', '〔전문 분야 3〕'],
  certs: ['〔자격증 1〕', '〔자격증 2〕'],
  career: ['〔경력 1〕', '〔경력 2〕', '〔경력 3〕'],
  programs: [
    { t: '〔대표 프로그램 1〕', d: '〔누구에게, 어떤 변화를〕' },
    { t: '〔대표 프로그램 2〕', d: '〔누구에게, 어떤 변화를〕' },
    { t: '〔대표 프로그램 3〕', d: '〔누구에게, 어떤 변화를〕' }
  ],
  schedule: '〔상담 가능 시간〕'
}));

window.SH_CAT = { pt: '헬스 PT', golf: '골프', stretch: 'P스트레칭', team: '팀 트레이닝' };
window.SH_CAT_EN = { pt: 'Personal Training', golf: 'Golf', stretch: 'P-Stretching', team: 'Team Training' };
window.SH_SILHOUETTE = '<svg viewBox="0 0 100 120" aria-hidden="true"><circle cx="50" cy="34" r="22" fill="#0B1F3A"/><path d="M8 118c2-30 20-46 42-46s40 16 42 46z" fill="#0B1F3A"/></svg>';
