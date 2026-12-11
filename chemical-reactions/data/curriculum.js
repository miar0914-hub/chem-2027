/* ==========================================================================
   2022 개정 「화학반응의 세계」 (미래엔 기준) 커리큘럼 SSOT (window.ChemData)
   ========================================================================== */

window.ChemData = {
  site: {
    title: '2022 개정 화학반응의 세계',
    subtitle: '마산내서여자고등학교 · 인터랙티브 수업 아카이브',
    year: '2027',
    textbook: '미래엔 화학반응의 세계'
  },

  units: [
    {
      id: 'u1',
      roman: 'Ⅰ',
      title: '산 염기 평형',
      color: '#1D4ED8',
      soft: '#E6ECFF',
      summary: '브뢴스테드·라우리 산과 염기, 산·염기 세기와 이온화 상수(Ka, Kb), 중화 적정 곡선, 염의 가수 분해와 완충 용액',
      lessons: [
        {
          id: '1-1',
          code: 'Ⅰ-1-1',
          title: '산과 염기',
          subtitle: '브뢴스테드·라우리 산·염기 정의, 짝산·짝염기 쌍, 양쪽성 물질(H₂O, HCO₃⁻)',
          standards: ['[12화반01-01]'],
          tags: ['브뢴스테드·라우리', '짝산·짝염기', '양성자 이동', '양쪽성 물질'],
          status: 'ready',
          slides: 10,
          featured: true,
          path: 'lessons/1-1-acid-base.html'
        },
        {
          id: '1-2',
          code: 'Ⅰ-1-2',
          title: '산과 염기의 상대적 세기',
          subtitle: '강산·약산 비교, 이온화 상수(Ka·Kb), 짝산·짝염기의 상대적 세기와 약산 pH 계산',
          standards: ['[12화반01-02]'],
          tags: ['강산·약산', 'Ka·Kb', '이온화도', '약산 pH 계산'],
          status: 'ready',
          slides: 11,
          path: 'lessons/1-2-acid-base-strength.html'
        },
        {
          id: '1-3',
          code: 'Ⅰ-1-3',
          title: '중화 적정',
          subtitle: '표준 용액, 중화 적정 곡선(강산+강염기 vs 약산+강염기), 페놀프탈레인 지시약 선택',
          standards: ['[12화반01-03]'],
          tags: ['중화 적정', '적정 곡선', '중화점 pH', '지시약 선택'],
          status: 'ready',
          slides: 11,
          path: 'lessons/1-3-titration.html'
        },
        {
          id: '1-4',
          code: 'Ⅰ-1-4',
          title: '염의 가수 분해',
          subtitle: '강산·약산·강염기·약염기 조합별 염의 액성 예측, Ka×Kb=Kw 관계와 염 수용액 pH',
          standards: ['[12화반01-04]'],
          tags: ['염의 가수 분해', '염의 액성', 'Ka×Kb=Kw', 'CH₃COONa·NH₄Cl'],
          status: 'ready',
          slides: 10,
          path: 'lessons/1-4-salt-hydrolysis.html'
        },
        {
          id: '1-5',
          code: 'Ⅰ-1-5',
          title: '완충 작용',
          subtitle: '완충 용액의 구성(약산+짝염기), 르샤틀리에 평형 이동 원리, 혈액 H₂CO₃/HCO₃⁻ 완충계',
          standards: ['[12화반01-05]'],
          tags: ['완충 용액', '평형 이동', '공통 이온 효과', '혈액 pH 7.4'],
          status: 'ready',
          slides: 10,
          path: 'lessons/1-5-buffer.html'
        }
      ]
    },
    {
      id: 'u2',
      roman: 'Ⅱ',
      title: '산화·환원 반응',
      color: '#0F766E',
      soft: '#D6F5F0',
      summary: '산화수와 반쪽 반응식, 화학 전지의 발전과 다니엘 전지·표준 환원 전위(E°), 전기 분해와 생활 속 산화·환원',
      lessons: [
        {
          id: '2-1',
          code: 'Ⅱ-1-1',
          title: '산화와 환원',
          subtitle: '전자 이동과 산화수 규칙, 산화제·환원제 판별, 반쪽 반응식을 이용한 반응식 완성',
          standards: ['[12화반02-01]'],
          tags: ['산화수 규칙', '산화제·환원제', '반쪽 반응식', '전자 이동'],
          status: 'ready',
          slides: 11,
          path: 'lessons/2-1-redox.html'
        },
        {
          id: '2-2',
          code: 'Ⅱ-1-2',
          title: '화학 전지의 발전',
          subtitle: '볼타 전지에서 리튬 이온·전고체·수소 연료 전지까지의 발전과 구조적 공통점',
          standards: ['[12화반02-02]'],
          tags: ['볼타 전지', '일차·이차 전지', '리튬 이온 전지', '전고체 전지'],
          status: 'ready',
          slides: 10,
          path: 'lessons/2-2-battery-evolution.html'
        },
        {
          id: '2-3',
          code: 'Ⅱ-1-3',
          title: '화학 전지의 원리',
          subtitle: '금속의 이온화 경향, 다니엘 전지와 염다리, 표준 환원 전위(E°)와 표준 전지 전위 계산',
          standards: ['[12화반02-03]'],
          tags: ['이온화 경향', '다니엘 전지', '염다리', '표준 환원 전위 E°'],
          status: 'ready',
          slides: 11,
          path: 'lessons/2-3-galvanic-cell.html'
        },
        {
          id: '2-4',
          code: 'Ⅱ-1-4',
          title: '전기 분해',
          subtitle: 'NaCl 용융액·수용액 전기 분해 비교, (+)산화·(-)환원, 은도금과 구리 전해 정련',
          standards: ['[12화반02-04]'],
          tags: ['전기 분해', 'NaCl 수용액', '은도금', '구리 전해 정련'],
          status: 'ready',
          slides: 11,
          path: 'lessons/2-4-electrolysis.html'
        },
        {
          id: '2-5',
          code: 'Ⅱ-1-5',
          title: '우리 생활 속 산화·환원 반응',
          subtitle: '광합성과 세포 호흡, 수소 연료 전지, 항산화제와 미생물 연료 전지(MFC)',
          standards: ['[12화반02-05]'],
          tags: ['광합성·세포 호흡', '수소 연료 전지', '항산화제', '미생물 연료 전지'],
          status: 'ready',
          slides: 10,
          path: 'lessons/2-5-redox-in-life.html'
        }
      ]
    },
    {
      id: 'u3',
      roman: 'Ⅲ',
      title: '탄소 화합물과 반응',
      color: '#FF5A1F',
      soft: '#FFE7DC',
      summary: '탄소 화합물의 다양성과 작용기(-OH, -CHO, -COOH), 알코올 산화와 은거울 반응, 첨가·축합 고분자와 3대 합성 탐구',
      lessons: [
        {
          id: '3-1',
          code: 'Ⅲ-1-1',
          title: '탄소 화합물의 종류',
          subtitle: '탄소의 다양성과 탄화수소(LNG·LPG·에텐·에타인), 작용기(-OH·-CHO·-COOH)와 시성식',
          standards: ['[12화반03-01]'],
          tags: ['탄화수소', '작용기', '시성식', '알코올·알데하이드·카복실산'],
          status: 'ready',
          slides: 11,
          path: 'lessons/3-1-carbon-compounds.html'
        },
        {
          id: '3-2',
          code: 'Ⅲ-1-2',
          title: '탄소 화합물의 화학 반응',
          subtitle: '포도당 발효, 알코올의 단계적 산화(-OH→-CHO→-COOH), 은거울 반응과 음주 측정기',
          standards: ['[12화반03-02]'],
          tags: ['단계적 산화', '작용기 변화', '은거울 반응', '음주 측정기'],
          status: 'ready',
          slides: 10,
          path: 'lessons/3-2-organic-reactions.html'
        },
        {
          id: '3-3',
          code: 'Ⅲ-1-3',
          title: '다양한 고분자 화합물',
          subtitle: '단위체와 고분자, 첨가 중합(PE·고무) vs 축합 중합(단백질·핵산·PET) 비교',
          standards: ['[12화반03-03]'],
          tags: ['단위체·고분자', '첨가 중합', '축합 중합', '단백질·핵산·PE·PET'],
          status: 'ready',
          slides: 10,
          path: 'lessons/3-3-polymers.html'
        },
        {
          id: '3-4',
          code: 'Ⅲ-1-4',
          title: '탄소 화합물의 유용성',
          subtitle: '나일론·아스피린의 과학·기술·사회(STS) 영향과 3대 합성 탐구(바나나 향·아스피린·나일론)',
          standards: ['[12화반03-04]'],
          tags: ['나일론·아스피린', 'STS 영향', '바나나 향 합성', '계면 중합'],
          status: 'ready',
          slides: 10,
          path: 'lessons/3-4-useful-carbon.html'
        }
      ]
    }
  ],

  phetSims: [
    {
      slug: 'acid-base-solutions',
      unitId: 'u1',
      unitLabel: 'Ⅰ단원 · 산·염기 세기',
      color: '#1D4ED8',
      title: '산-염기 수용액 (Acid-Base Solutions)',
      desc: '강산·약산·강염기·약염기의 입자 이온화 비율, pH 미터, 지시약 색 변화, 전기 전도도를 한눈에 비교합니다.',
      url: 'https://phet.colorado.edu/sims/html/acid-base-solutions/latest/acid-base-solutions_ko.html'
    },
    {
      slug: 'ph-scale',
      unitId: 'u1',
      unitLabel: 'Ⅰ단원 · pH와 희석',
      color: '#1D4ED8',
      title: 'pH 척도 (pH Scale)',
      desc: '일상 속 여러 수용액의 pH와 H₃O⁺·OH⁻ 이온 농도 비율을 물 희석과 함께 정량적으로 탐구합니다.',
      url: 'https://phet.colorado.edu/sims/html/ph-scale/latest/ph-scale_ko.html'
    },
    {
      slug: 'concentration',
      unitId: 'u1',
      unitLabel: 'Ⅰ단원 · 표준 용액',
      color: '#1D4ED8',
      title: '농도 (Concentration)',
      desc: '용질의 양과 용매 부피를 조절하며 몰 농도(M) 변화를 측정하고 중화 적정 표준 용액 제조 원리를 이해합니다.',
      url: 'https://phet.colorado.edu/sims/html/concentration/latest/concentration_ko.html'
    },
    {
      slug: 'circuit-construction-kit-dc',
      unitId: 'u2',
      unitLabel: 'Ⅱ단원 · 전지와 전류',
      color: '#0F766E',
      title: '직류 회로 제작 키트 (Circuit Construction Kit: DC)',
      desc: '전지와 도선, 전구, 전압계를 연결해 전자 이동 방향과 전류 방향, 전압 관계를 시각적으로 확인합니다.',
      url: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_ko.html'
    },
    {
      slug: 'build-a-molecule',
      unitId: 'u3',
      unitLabel: 'Ⅲ단원 · 탄소 화합물',
      color: '#FF5A1F',
      title: '분자 만들기 (Build a Molecule)',
      desc: '탄소·수소·산소 원자를 결합해 메테인, 에텐, 에탄올 등 다양한 탄소 화합물 분자 구조를 3D로 조립합니다.',
      url: 'https://phet.colorado.edu/sims/html/build-a-molecule/latest/build-a-molecule_ko.html'
    },
    {
      slug: 'molecule-shapes',
      unitId: 'u3',
      unitLabel: 'Ⅲ단원 · 분자 구조',
      color: '#FF5A1F',
      title: '분자 모형 (Molecule Shapes)',
      desc: '단일·이중·삼중 결합과 비공유 전자쌍에 따른 탄소 화합물의 입체 구조와 결합각을 관찰합니다.',
      url: 'https://phet.colorado.edu/sims/html/molecule-shapes/latest/molecule-shapes_ko.html'
    }
  ],

  getAllLessons: function () {
    const out = [];
    this.units.forEach(function (u) {
      u.lessons.forEach(function (l) {
        out.push(Object.assign({}, l, { unitId: u.id, unitRoman: u.roman, unitTitle: u.title, unitColor: u.color }));
      });
    });
    return out;
  },

  findLesson: function (id) {
    return this.getAllLessons().find(function (l) { return l.id === id; }) || null;
  }
};
