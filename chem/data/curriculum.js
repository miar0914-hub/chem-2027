/* ==========================================================================
   2022 개정 교육과정 고등학교 화학 — 전 단원·차시 메타데이터 (Single Source of Truth)
   새 차시를 완성할 때마다 해당 항목의 status를 'ready'로, path를 파일 경로로 연결하세요.
   ========================================================================== */

window.ChemData = {
  site: {
    title: '2022 개정 화학',
    subtitle: '인터랙티브 수업 · 탐구 아카이브',
    school: '마산내서여자고등학교',
    year: '2027학년도',
    teacher: '화학 교과 운영',
    description: '수업 중에는 1920×1080 전자칠판 슬라이드로, 방과 후에는 스마트폰·태블릿 복습 노트로 활용하는 인터랙티브 화학 홈페이지입니다.'
  },

  units: [
    {
      id: 'u1',
      roman: 'Ⅰ',
      title: '화학의 언어',
      eng: 'LANGUAGE OF CHEMISTRY',
      color: '#1D4ED8',
      soft: '#E6ECFF',
      summary: '인류 문명과 화학의 기여, 물질의 양(몰)과 화학식량, 화학 반응식의 양적 관계',
      lessons: [
        {
          id: '1-1',
          code: 'Ⅰ-1-1',
          title: '화학과 현대 과학·기술·사회',
          subtitle: '식량·의류·주거·보건 문제 해결과 지속 가능한 미래',
          standards: ['[12화학01-01]'],
          tags: ['하버-보슈법', '철근 콘크리트', 'CCUS'],
          slides: 29,
          status: 'ready',
          featured: true,
          path: 'lessons/1-1-chemistry-sts.html'
        },
        {
          id: '1-2',
          code: 'Ⅰ-1-2',
          title: '몰과 물질의 양',
          subtitle: '원자량·분자량·화학식량, 1몰 상자 비유, 입자 수↔질량↔부피 환산',
          standards: ['[12화학01-02]'],
          tags: ['아보가드로수', '몰질량', '기체 부피'],
          slides: 22,
          status: 'ready',
          path: 'lessons/1-2-mole.html'
        },
        {
          id: '1-3',
          code: 'Ⅰ-2-1',
          title: '화학 반응식의 의미와 양적 관계',
          subtitle: '계수비 = 몰수비 = 부피비, 한계 반응물과 생성물 질량·부피 계산',
          standards: ['[12화학01-03]'],
          tags: ['계수 맞추기', '양적 관계', '한계 반응물'],
          slides: 24,
          status: 'ready',
          path: 'lessons/1-3-stoichiometry.html'
        }
      ]
    },
    {
      id: 'u2',
      roman: 'Ⅱ',
      title: '물질의 구조와 성질',
      eng: 'STRUCTURE & PROPERTIES',
      color: '#0F766E',
      soft: '#D6F5F0',
      summary: '화학 결합의 전기적 성질, 전기음성도와 극성, 루이스 전자점식, VSEPR 분자 구조와 성질',
      lessons: [
        {
          id: '2-0',
          code: 'Ⅱ-0 (선수)',
          title: '원소의 주기성과 화학 결합 복습',
          subtitle: '통합과학 연계: 옥텟 규칙, 이온 결합과 공유 결합의 형성 원리',
          standards: ['통합과학 연계'],
          tags: ['선수학습', '옥텟 규칙', '주기율표'],
          slides: 18,
          status: 'ready',
          path: 'lessons/2-0-bridge-bonding.html'
        },
        {
          id: '2-1',
          code: 'Ⅱ-1-1',
          title: '화학 결합의 전기적 성질',
          subtitle: '물의 전기 분해와 염화 나트륨 용융액 전기 분해로 추론하는 결합의 본질',
          standards: ['[12화학02-01]'],
          tags: ['전기 분해', '이온 결합', '공유 결합'],
          slides: 21,
          status: 'ready',
          path: 'lessons/2-1-electrical-bonding.html'
        },
        {
          id: '2-2',
          code: 'Ⅱ-1-2',
          title: '전기음성도와 결합의 극성',
          subtitle: '전기음성도의 주기적 변화, 극성·무극성 공유 결합과 쌍극자 모멘트',
          standards: ['[12화학02-02]'],
          tags: ['전기음성도', '쌍극자 모멘트', '결합의 극성'],
          slides: 20,
          status: 'ready',
          path: 'lessons/2-2-electronegativity.html'
        },
        {
          id: '2-3',
          code: 'Ⅱ-2-1',
          title: '루이스 전자점식',
          subtitle: '원자·이온·분자의 루이스 전자점식과 단일·이중·삼중 결합 표현',
          standards: ['[12화학02-03]'],
          tags: ['공유 전자쌍', '비공유 전자쌍', '다중 결합'],
          slides: 20,
          status: 'ready',
          path: 'lessons/2-3-lewis-dot.html'
        },
        {
          id: '2-4',
          code: 'Ⅱ-2-2',
          title: '전자쌍 반발 이론과 분자 구조',
          subtitle: 'VSEPR 원리로 예측하는 선형·평면 삼각형·정사면체·삼각뿔·굽은형과 결합각',
          standards: ['[12화학02-03]'],
          tags: ['VSEPR', '결합각', '3D 분자 구조'],
          slides: 22,
          status: 'ready',
          path: 'lessons/2-4-vsepr.html'
        },
        {
          id: '2-5',
          code: 'Ⅱ-2-3',
          title: '분자 구조에 따른 물질의 성질',
          subtitle: '분자의 대칭성과 극성 판별, 용해도·끓는점·전기장 속 거동 비교',
          standards: ['[12화학02-04]'],
          tags: ['극성 분자', '용해도', '캡사이신'],
          slides: 23,
          status: 'ready',
          path: 'lessons/2-5-molecular-properties.html'
        }
      ]
    },
    {
      id: 'u3',
      roman: 'Ⅲ',
      title: '화학 평형',
      eng: 'CHEMICAL EQUILIBRIUM',
      color: '#FF5A1F',
      soft: '#FFE7DC',
      summary: '가역 반응과 동적 평형, 평형 상수(K), 반응 지수(Q), 르샤틀리에 원리와 사이다 공정 탐구',
      lessons: [
        {
          id: '3-1',
          code: 'Ⅲ-1-1',
          title: '가역 반응과 화학 평형',
          subtitle: '나프탈렌 시계·인문학×예술 도입, 가역·비가역 반응 비교, 상·용해·화학 평형',
          standards: ['[12화학03-01]'],
          tags: ['나프탈렌 시계', '동적 평형', 'NO₂/N₂O₄'],
          slides: 34,
          status: 'ready',
          path: 'lessons/3-1-reversible-equilibrium.html'
        },
        {
          id: '3-2',
          code: 'Ⅲ-1-2',
          title: '화학 평형과 평형 상수',
          subtitle: '반응물과 생성물의 농도 자료로 평형 상수(K) 도출 및 의미 해석',
          standards: ['[12화학03-02]'],
          tags: ['평형 상수 K', 'ICE 표', '온도 의존성'],
          slides: 21,
          status: 'ready',
          path: 'lessons/3-2-equilibrium-constant.html'
        },
        {
          id: '3-3',
          code: 'Ⅲ-1-3',
          title: '화학 반응의 진행 방향 예측',
          subtitle: '반응 지수(Q)와 평형 상수(K) 비교를 통한 정반응·역반응 진행 예측',
          standards: ['[12화학03-03]'],
          tags: ['반응 지수 Q', 'Q vs K', '진행 방향'],
          slides: 18,
          status: 'ready',
          path: 'lessons/3-3-reaction-quotient.html'
        },
        {
          id: '3-4',
          code: 'Ⅲ-2-1',
          title: '농도·압력·온도 변화와 화학 평형 이동',
          subtitle: '크로뮴산 이온, NO₂/N₂O₄, 염화 코발트(Ⅱ) 평형과 르샤틀리에 원리',
          standards: ['[12화학03-04]'],
          tags: ['르샤틀리에', '농도·압력·온도', '색 변화'],
          slides: 26,
          status: 'ready',
          path: 'lessons/3-4-le-chatelier.html'
        },
        {
          id: '3-5',
          code: 'Ⅲ-2-2 (탐구)',
          title: '화학 평형 이동 — 사이다 공정',
          subtitle: 'MBL 압력·온도 센서 가설 검증 실험, 사이다 공정 시뮬레이터, 패들렛 결과 공유',
          standards: ['[12화학03-04]'],
          tags: ['사이다 공정', 'MBL 압력센서', '르샤틀리에'],
          slides: 17,
          status: 'ready',
          featured: true,
          path: 'lessons/3-5-cider-equilibrium.html'
        }
      ]
    },
    {
      id: 'u4',
      roman: 'Ⅳ',
      title: '역동적인 화학 반응',
      eng: 'DYNAMIC CHEMICAL REACTIONS',
      color: '#6D28D9',
      soft: '#EDE9FE',
      summary: '몰 농도와 표준 용액 제조, 물의 자동 이온화와 pH, 산·염기 중화 반응의 양적 관계와 중화 적정',
      lessons: [
        {
          id: '4-1',
          code: 'Ⅳ-1-1',
          title: '몰 농도와 표준 용액 제조',
          subtitle: '퍼센트 농도 vs 몰 농도(M = n/V), 0.05 M 황산 구리(Ⅱ) 수용액 제조 실험',
          standards: ['[12화학04-02]'],
          tags: ['Ⅲ단원 선행 추천', 'M = n/V', '표준 용액'],
          slides: 25,
          status: 'ready',
          path: 'lessons/4-1-molarity.html'
        },
        {
          id: '4-2',
          code: 'Ⅳ-1-2',
          title: '물의 자동 이온화와 pH',
          subtitle: '물의 이온화 상수(Kw), 로그 스케일과 수소 이온 지수(pH)의 도입 배경',
          standards: ['[12화학04-01]', '[12화학04-03]'],
          tags: ['Kw', 'pH = -log[H₃O⁺]', '액성 판별'],
          slides: 23,
          status: 'ready',
          path: 'lessons/4-2-water-ph.html'
        },
        {
          id: '4-3',
          code: 'Ⅳ-2-1',
          title: '중화 반응의 양적 관계와 중화 적정',
          subtitle: '알짜 이온 반응식, 혼합 용액 이온 수 추적, 지시약과 중화 적정 실험',
          standards: ['[12화학04-04]', '[12화학04-05]'],
          tags: ['nMV = n\'M\'V\'', '중화 적정', '이온 모형'],
          slides: 25,
          status: 'ready',
          path: 'lessons/4-3-neutralization.html'
        }
      ]
    },
    {
      id: 'up',
      roman: '★',
      title: '수행평가 · 탐구 프로젝트',
      eng: 'PERFORMANCE ASSESSMENT HUB',
      color: '#141414',
      soft: '#D9FF00',
      summary: '전공 연계 화학 메커니즘 심층 분석 및 정량적 모델링(반영 50%) 안내·루브릭·기획안 템플릿',
      lessons: [
        {
          id: 'p-1',
          code: '프로젝트',
          title: '전공 연계 화학 메커니즘 심층 분석 & 정량적 모델링',
          subtitle: '2022 개정 성취기준(분자 구조·평형 상수·르샤틀리에·몰농도·pH·중화) 기반 채점 기준표 및 작성 가이드',
          standards: ['[12화학02-04]', '[12화학03-02]', '[12화학03-04]', '[12화학04-02]'],
          tags: ['수행평가 50%', '진로 연계', '정량 모델링'],
          slides: 13,
          status: 'ready',
          path: 'lessons/p-1-project-guide.html'
        }
      ]
    }
  ],

  phetSims: [
    {
      slug: 'balancing-chemical-equations',
      unitId: 'u1',
      unitLabel: 'Ⅰ-2-1 화학 반응식',
      color: '#1D4ED8',
      title: '화학 반응식 균형 맞추기',
      desc: '저울·막대그래프로 원자의 개수를 비교하며 계수 맞추기 + 게임 모드',
      url: 'https://phet.colorado.edu/sims/html/balancing-chemical-equations/latest/balancing-chemical-equations_ko.html'
    },
    {
      slug: 'reactants-products-and-leftovers',
      unitId: 'u1',
      unitLabel: 'Ⅰ-2-1 한계 반응물',
      color: '#1D4ED8',
      title: '반응물, 생성물과 남은 물질',
      desc: '샌드위치 레시피부터 화학 반응까지 한계 반응물과 남은 입자 확인',
      url: 'https://phet.colorado.edu/sims/html/reactants-products-and-leftovers/latest/reactants-products-and-leftovers_ko.html'
    },
    {
      slug: 'build-an-atom',
      unitId: 'u2',
      unitLabel: 'Ⅱ-0 원소의 주기성',
      color: '#0F766E',
      title: '원자 만들기',
      desc: '양성자·중성자·전자를 직접 배치해 원자번호·껍질·이온 전하 체험',
      url: 'https://phet.colorado.edu/sims/html/build-an-atom/latest/build-an-atom_ko.html'
    },
    {
      slug: 'build-a-molecule',
      unitId: 'u2',
      unitLabel: 'Ⅱ-2-1 공유 결합',
      color: '#0F766E',
      title: '분자 만들기',
      desc: '원자를 조립해 다양한 공유 결합 분자를 만들고 3D 모형으로 확인',
      url: 'https://phet.colorado.edu/sims/html/build-a-molecule/latest/build-a-molecule_ko.html'
    },
    {
      slug: 'molecule-polarity',
      unitId: 'u2',
      unitLabel: 'Ⅱ-1-2 · Ⅱ-2-3 극성',
      color: '#0F766E',
      title: '분자 극성 & 전기장',
      desc: '전기음성도 조절, 부분 전하(δ+/δ-), 쌍극자, 외부 전기장 분자 회전',
      url: 'https://phet.colorado.edu/sims/html/molecule-polarity/latest/molecule-polarity_ko.html'
    },
    {
      slug: 'molecule-shapes',
      unitId: 'u2',
      unitLabel: 'Ⅱ-2-2 VSEPR',
      color: '#0F766E',
      title: '분자 모양 3D (VSEPR)',
      desc: '공유·비공유 전자쌍 추가하며 3D 회전 및 결합각(109.5°/107°/104.5°) 비교',
      url: 'https://phet.colorado.edu/sims/html/molecule-shapes/latest/molecule-shapes_ko.html'
    },
    {
      slug: 'states-of-matter',
      unitId: 'u3',
      unitLabel: 'Ⅲ-1-1 상평형',
      color: '#FF5A1F',
      title: '물질의 상태와 상평형',
      desc: '밀폐 용기 가열·냉각·압축으로 증발·응축 입자 운동 관찰',
      url: 'https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_ko.html'
    },
    {
      slug: 'gas-properties',
      unitId: 'u3',
      unitLabel: 'Ⅲ-2-1 압력·온도',
      color: '#FF5A1F',
      title: '기체 성질',
      desc: '부피·압력·온도·입자 수 변화에 따른 기체 충돌과 압력 변화 탐구',
      url: 'https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_ko.html'
    },
    {
      slug: 'molarity',
      unitId: 'u4',
      unitLabel: 'Ⅳ-1-1 몰 농도',
      color: '#6D28D9',
      title: '몰 농도 (M = n/V)',
      desc: '용질 몰수와 용액 부피 슬라이더로 몰 농도 실시간 변화 및 포화 한계 확인',
      url: 'https://phet.colorado.edu/sims/html/molarity/latest/molarity_ko.html'
    },
    {
      slug: 'concentration',
      unitId: 'u4',
      unitLabel: 'Ⅳ-1-1 용액 제조·희석',
      color: '#6D28D9',
      title: '용액의 농도',
      desc: '용질 투입·물 추가 희석·증발·배수를 농도 센서로 직접 측정',
      url: 'https://phet.colorado.edu/sims/html/concentration/latest/concentration_ko.html'
    },
    {
      slug: 'ph-scale',
      unitId: 'u4',
      unitLabel: 'Ⅳ-1-2 pH',
      color: '#6D28D9',
      title: 'pH 척도',
      desc: '일상 용액 희석 시 H₃O⁺ / OH⁻ 개수와 pH 로그 스케일 변화 관찰',
      url: 'https://phet.colorado.edu/sims/html/ph-scale/latest/ph-scale_ko.html'
    },
    {
      slug: 'acid-base-solutions',
      unitId: 'u4',
      unitLabel: 'Ⅳ-1-2 · Ⅳ-2 산·염기',
      color: '#6D28D9',
      title: '산-염기 용액',
      desc: '강산·약산·강염기·약염기 이온화도, pH 미터, 전구 전기 전도도 비교',
      url: 'https://phet.colorado.edu/sims/html/acid-base-solutions/latest/acid-base-solutions_ko.html'
    }
  ],

  /* Helper: flatten lessons with unit reference */
  getAllLessons: function () {
    const out = [];
    this.units.forEach(function (u) {
      u.lessons.forEach(function (l) {
        out.push(Object.assign({}, l, {
          unitId: u.id,
          unitRoman: u.roman,
          unitTitle: u.title,
          unitColor: u.color,
          unitSoft: u.soft
        }));
      });
    });
    return out;
  },

  findLesson: function (lessonId) {
    return this.getAllLessons().find(function (l) { return l.id === lessonId; }) || null;
  }
};
