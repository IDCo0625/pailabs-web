/* 홈 첫 화면: scroll-world 엔진(MIT, github.com/oso95/scroll-world)으로 스크롤 영상 */
(function () {
  var world = document.getElementById('world');
  if (!world || typeof mountScrollWorld !== 'function') return;

  // 영상·사진은 Higgsfield 저장소 주소. 컴퓨터는 1080p 본편(D), 휴대폰은 720p 가벼운 판(M).
  var U = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Kh5nUFluCqoXXQrzp6v2GahlTO/';
  var S = 'https://d8j0ntlcm91z4.cloudfront.net/user_3Kh5nUFluCqoXXQrzp6v2GahlTO/';
  var D = { 0: '3fdd7e13-7142-443c-9269-08b5c3fc507c', 1: 'd7e91f7d-5e8d-44a4-9d59-4a0d3796c4cb', 2: '8d5594d2-7571-474b-811e-f2ed7d922ab4',
              3: 'ba43e099-a4eb-4509-9c02-c9b1f2949f14', 4: 'b1b1ecae-7fd6-4460-ae4f-ed558274767e', 5: '4d00d4a8-434b-4e2c-b2d6-b495974ac87c' };
  var DC = [ '3b804886-4141-4b5e-9aef-518ab7f0efaf', '44214b9e-0eed-4b18-851c-744f3ab6cc36', '8606e9a4-fb5b-4a47-8cbf-fa747f4efdd9',
             '49007feb-c430-4745-b051-5ffda5278b0d', '1bd65ee0-b939-41c4-b5a3-8c0b8c99d613' ];
  var M = ['93efc7bf-833e-4687-94f2-00d513167b08', '3e5c1b8f-e853-429c-aa4f-3f4c57cb5681', 'cad6223d-2d1e-42e7-ad6c-0c5577b69866',
           'a4ae1eb5-6228-4a6e-a785-1dc9b83c32c0', '44e8abb5-5cdb-4adc-96f6-4a0a3d42b0d8', '423c45ee-b5ed-41e1-b4ff-1ac81248d59a'];
  var MC = ['982d0419-63aa-422f-a028-c11d7dd14cd9', '6119a7e9-31e1-41fd-9a26-f7b67ac6c4d6', 'd6e0e398-f201-4dcf-ad8d-a29b2efb4f9f',
            '5c8e13fd-551b-4213-9b26-2f62152e7bca', '48b8857e-11c9-4e0c-9bda-84d913a6def1'];
  var STILL = ['https://d2ol7oe51mr4n9.cloudfront.net/user_3Kh5nUFluCqoXXQrzp6v2GahlTO/e2c7168a-c6ea-4549-9c5c-4a00ddc76335.jpg', 'hf_20261210_081031_75ee5b9e-c8f6-44ff-9759-9ee9edd428b3.png',
               'hf_20261210_081032_0e3f2009-deac-469d-bfed-2b689544a9ac.png', 'hf_20261210_081030_bcc2c606-d5b6-47c9-a1a9-5cf59034417e.png',
               'hf_20261210_081032_6c915338-9724-496b-b685-0e02008a89a5.png', 'hf_20261210_081032_c2838c19-4356-43f9-9001-1d54fe02ebd4.png'];

  var COPY = [
    { id: 'pailabs', label: '파이랩스', eyebrow: 'PAI LABS · APP & AI SOFTWARE',
      title: '아이디어를 움직이는 소프트웨어로', body: '파이랩스는 앱과 AI 소프트웨어를 만들고, 그 기술을 가르칩니다.', tags: [] },
    { id: 'academy', label: 'AI 아카데미', eyebrow: 'AI ACADEMY',
      title: '손으로 만들고, AI로 생각하는 수업', body: '특성화고 학생들이 아두이노와 로봇팔, 드론으로 직접 만들며 AI를 배웁니다.',
      tags: ['피지컬 AI', 'AI 반도체', '드론항공우주'] },
    { id: 'pailabs-ai', label: '파이랩스 AI', eyebrow: 'PAILABS AI',
      title: '여러 AI를 한 화면에서', body: 'Claude, ChatGPT, Gemini를 학생 계정 없이 수업 단위로 쓰는 교육용 AI 플랫폼.', tags: ['개발 중'] },
    { id: 'popket', label: '팝켓', eyebrow: 'POPKET',
      title: '휴대폰 하나로 끝내는 여행', body: '여행자 커뮤니티, 지도 길찾기, 티켓 보관까지 한 앱에.', tags: ['개발 중'] },
    { id: 'schoolpass', label: '학교패스', eyebrow: 'SCHOOLPASS',
      title: '학교 방문, QR 하나로', body: '웹·카카오톡으로 예약하고, 지킴이실에서 QR로 입교·퇴교를 확인합니다.', tags: ['개발 중'] },
    { id: 'together', label: '함께', eyebrow: 'CONTACT',
      title: '함께 만들어 볼까요?', body: '서비스 도입, 개발, 교육 문의를 남겨 주세요.', tags: [],
      cta: { primary: { label: '문의하기', href: 'contact.html' }, secondary: { label: '서비스 보기', href: 'service.html' } } }
  ];

  var sections = COPY.map(function (c, i) {
    var o = {};
    for (var k in c) o[k] = c[k];
    o.still = STILL[i].indexOf('http') === 0 ? STILL[i] : S + STILL[i];
    o.clip = D[i] ? U + D[i] + '.mp4' : U + M[i] + '.mp4';
    o.clipMobile = U + M[i] + '.mp4';
    o.accent = '#87CBB9';
    return o;
  });

  mountScrollWorld(world, {
    nav: false,
    hint: '스크롤해서 들어가 보세요',
    diveScroll: 1.4,
    connScroll: 0.9,
    sections: sections,
    connectors: MC.map(function (id, i) { return U + (DC[i] || id) + '.mp4'; }),
    connectorsMobile: MC.map(function (id) { return U + id + '.mp4'; })
  });

  // 영상 구간이 끝나면 머리글을 원래 색으로
  var header = document.querySelector('.home-header');
  var after = document.querySelector('.after-world');
  function onScroll() {
    if (!header || !after) return;
    header.classList.toggle('solid', after.getBoundingClientRect().top < 80);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
