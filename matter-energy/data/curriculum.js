/* ==========================================================================
   2022 개정 「물질과 에너지」 (미래엔 정대홍 기준) 커리큘럼 SSOT (window.ChemData)
   ========================================================================== */

window.ChemData = {
  site: {
    title: '2022 개정 물질과 에너지',
    subtitle: '마산내서여자고등학교 · 인터랙티브 수업 아카이브',
    year: '2027',
    textbook: '미래엔 물질과 에너지 (정대홍 외)'
  },

  units: [
    {
      id: 'u1',
      roman: 'Ⅰ',
      title: '물질의 세 가지 상태',
      color: '#1D4ED8',
      soft: '#E6ECFF',
      summary: '기체 법칙과 이상 기체 방정식, 부분 압력과 몰분율, 분자 간 상호작용과 액체·고체의 성질',
      lessons: [
        {
          id: '1-1',
          code: 'Ⅰ-1-1',
          title: '기체의 성질',
          subtitle: '보일·샤를·아보가드로 법칙과 이상 기체 방정식(PV=nRT)',
          standards: ['[12물에01-01]'],
          tags: ['보일 법칙', '샤를 법칙', '아보가드로 법칙', 'PV=nRT', '기체 시뮬레이터'],
          status: 'ready',
          slides: 13,
          featured: true,
          path: 'lessons/1-1-gas-laws.html'
        },
        {
          id: '1-2',
          code: 'Ⅰ-1-2',
          title: '혼합 기체의 부분 압력과 몰분율',
          subtitle: '돌턴의 부분 압력 법칙, 몰분율(X), 콕 열기 혼합 기체 계산',
          standards: ['[12물에01-02]'],
          tags: ['부분 압력', '몰분율', '돌턴 법칙', '콕 열기 실험'],
          status: 'ready',
          slides: 11,
          path: 'lessons/1-2-partial-pressure.html'
        },
        {
          id: '1-3',
          code: 'Ⅰ-1-3',
          title: '액체의 분자 간 상호작용',
          subtitle: '쌍극자·쌍극자 힘, 분산력, 수소 결합, 증기압 곡선과 상평형 그림',
          standards: ['[12물에01-03]'],
          tags: ['분산력', '쌍극자 힘', '수소 결합', '증기압', '상평형'],
          status: 'ready',
          slides: 11,
          path: 'lessons/1-3-intermolecular-forces.html'
        },
        {
          id: '1-4',
          code: 'Ⅰ-1-4',
          title: '고체의 종류와 구조',
          subtitle: '결정성·비결정성 고체와 4가지 결정(분자·공유·이온·금속)의 구조와 성질',
          standards: ['[12물에01-04]'],
          tags: ['결정성 고체', '분자 결정', '공유 결정', '이온 결정', '금속 결정'],
          status: 'ready',
          slides: 11,
          path: 'lessons/1-4-solid-crystals.html'
        }
      ]
    },
    {
      id: 'u2',
      roman: 'Ⅱ',
      title: '용액의 성질',
      color: '#0F766E',
      soft: '#D6F5F0',
      summary: '수소 결합에 의한 물의 독특한 성질, 묽은 용액의 총괄성(증기압·끓는점·어는점·삼투압)',
      lessons: [
        {
          id: '2-1',
          code: 'Ⅱ-1-1',
          title: '경이로운 물의 성질',
          subtitle: '수소 결합이 만드는 큰 비열, 4 ℃ 최대 밀도, 큰 표면 장력과 모세관 현상',
          standards: ['[12물에02-01]'],
          tags: ['수소 결합', '비열', '4℃ 최대 밀도', '표면 장력', '모세관 현상'],
          status: 'ready',
          slides: 11,
          path: 'lessons/2-1-water-properties.html'
        },
        {
          id: '2-2',
          code: 'Ⅱ-1-2',
          title: '용액의 성질',
          subtitle: '증기 압력 내림과 라울 법칙, 몰랄 농도(m), 끓는점 오름과 어는점 내림',
          standards: ['[12물에02-02]'],
          tags: ['증기압 내림', '라울 법칙', '몰랄 농도', '끓는점 오름', '어는점 내림'],
          status: 'ready',
          slides: 11,
          path: 'lessons/2-2-colligative-properties.html'
        },
        {
          id: '2-3',
          code: 'Ⅱ-1-3',
          title: '삼투 현상',
          subtitle: '반투막과 삼투 현상, 삼투압(π=CRT), 묽은 용액의 총괄성과 생명·일상 사례',
          standards: ['[12물에02-03]'],
          tags: ['반투막', '삼투 현상', '삼투압', '판트호프 법칙', '총괄성'],
          status: 'ready',
          slides: 11,
          path: 'lessons/2-3-osmosis.html'
        }
      ]
    },
    {
      id: 'u3',
      roman: 'Ⅲ',
      title: '화학 변화의 자발성',
      color: '#FF5A1F',
      soft: '#FFE7DC',
      summary: '반응 엔탈피와 열화학 반응식, 헤스 법칙과 간이 열량계, 엔트로피와 화학 변화의 자발성',
      lessons: [
        {
          id: '3-1',
          code: 'Ⅲ-1-1',
          title: '화학 반응과 엔탈피',
          subtitle: '엔탈피(H), 발열·흡열 반응, 열화학 반응식과 대체 연료 효율성 비교',
          standards: ['[12물에03-01]'],
          tags: ['엔탈피', '발열·흡열', '열화학 반응식', '연소 엔탈피'],
          status: 'ready',
          slides: 10,
          path: 'lessons/3-1-enthalpy.html'
        },
        {
          id: '3-2',
          code: 'Ⅲ-1-2',
          title: '반응 경로와 반응 엔탈피',
          subtitle: '헤스 법칙(총열량 불변 법칙), 반응식 조합 계산, 간이 열량계(Q=cmΔt)',
          standards: ['[12물에03-02]'],
          tags: ['헤스 법칙', '반응 경로', '간이 열량계', 'Q=cmΔt'],
          status: 'ready',
          slides: 10,
          path: 'lessons/3-2-hess-law.html'
        },
        {
          id: '3-3',
          code: 'Ⅲ-1-3',
          title: '화학 변화의 자발성',
          subtitle: '자발적 변화, 엔트로피(S)의 확률적 의미, ΔH와 ΔS에 따른 자발성 4유형 판단',
          standards: ['[12물에03-03]'],
          tags: ['자발적 변화', '엔트로피', '무질서도', 'ΔH·ΔS 자발성'],
          status: 'ready',
          slides: 11,
          path: 'lessons/3-3-spontaneity-entropy.html'
        }
      ]
    },
    {
      id: 'u4',
      roman: 'Ⅳ',
      title: '반응 속도',
      color: '#6D28D9',
      soft: '#EDE9FE',
      summary: '화학 반응 속도와 반응 속도식, 일차 반응의 반감기, 유효 충돌과 활성화 에너지, 농도·온도·촉매의 영향',
      lessons: [
        {
          id: '4-1',
          code: 'Ⅳ-1-1',
          title: '화학 반응 속도',
          subtitle: '평균·순간·초기 반응 속도, 반응 속도식(v=k[A]ᵐ[B]ⁿ)과 실험 자료 해석',
          standards: ['[12물에04-01]'],
          tags: ['평균·순간 속도', '반응 속도식', '반응 차수', '속도 상수 k'],
          status: 'ready',
          slides: 10,
          path: 'lessons/4-1-reaction-rate.html'
        },
        {
          id: '4-2',
          code: 'Ⅳ-1-2',
          title: '일차 반응의 반감기',
          subtitle: '농도에 무관한 일정한 반감기(t₁/₂), 방사성 탄소 연대 측정과 의료 PET 활용',
          standards: ['[12물에04-02]'],
          tags: ['반감기', '일차 반응', '연대 측정', 'PET 동위원소'],
          status: 'ready',
          slides: 10,
          path: 'lessons/4-2-half-life.html'
        },
        {
          id: '4-3',
          code: 'Ⅳ-1-3',
          title: '유효 충돌과 활성화 에너지',
          subtitle: '충돌 방향과 운동 에너지 조건, 활성화물, Ea·Ea\'와 반응 엔탈피(ΔH=Ea-Ea\')',
          standards: ['[12물에04-03]'],
          tags: ['유효 충돌', '활성화 에너지', '활성화물', 'ΔH=Ea-Ea\''],
          status: 'ready',
          slides: 9,
          path: 'lessons/4-3-activation-energy.html'
        },
        {
          id: '4-4',
          code: 'Ⅳ-1-4',
          title: '농도, 온도, 촉매에 따른 반응 속도의 변화',
          subtitle: '농도·압력·표면적, 볼츠만 에너지 분포, 정촉매·부촉매·광촉매·효소의 작용',
          standards: ['[12물에04-04]'],
          tags: ['농도·표면적', '볼츠만 분포', '정촉매·부촉매', '광촉매·효소'],
          status: 'ready',
          slides: 10,
          path: 'lessons/4-4-rate-factors.html'
        }
      ]
    }
  ],

  phetSims: [
    {
      slug: 'gas-properties',
      unitId: 'u1',
      unitLabel: 'Ⅰ단원 · 기체',
      color: '#1D4ED8',
      title: '기체의 성질 (Gas Properties)',
      desc: '펌프로 기체 입자를 주입하고 부피·온도·입자 수를 조절하며 압력(P)과 충돌 횟수 변화를 실시간 관찰합니다.',
      url: 'https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_ko.html'
    },
    {
      slug: 'states-of-matter-basics',
      unitId: 'u1',
      unitLabel: 'Ⅰ단원 · 상태 변화',
      color: '#1D4ED8',
      title: '물질의 상태: 기초 (States of Matter)',
      desc: '네온·아르곤·산소·물의 고체·액체·기체 배열과 온도·압력에 따른 상변화를 입자 모형으로 탐구합니다.',
      url: 'https://phet.colorado.edu/sims/html/states-of-matter-basics/latest/states-of-matter-basics_ko.html'
    },
    {
      slug: 'molecule-polarity',
      unitId: 'u1',
      unitLabel: 'Ⅰ단원 · 극성',
      color: '#1D4ED8',
      title: '분자의 극성 (Molecule Polarity)',
      desc: '전기음성도 차이와 분자 구조에 따른 쌍극자 모멘트와 부분 전하(δ⁺, δ⁻) 분포를 확인합니다.',
      url: 'https://phet.colorado.edu/sims/html/molecule-polarity/latest/molecule-polarity_ko.html'
    },
    {
      slug: 'concentration',
      unitId: 'u2',
      unitLabel: 'Ⅱ단원 · 용액',
      color: '#0F766E',
      title: '농도 (Concentration)',
      desc: '용질 추가, 물 보충, 증발을 통해 용액의 농도 변화와 포화 상태를 직관적으로 측정합니다.',
      url: 'https://phet.colorado.edu/sims/html/concentration/latest/concentration_ko.html'
    },
    {
      slug: 'energy-forms-and-changes',
      unitId: 'u3',
      unitLabel: 'Ⅲ단원 · 열과 에너지',
      color: '#FF5A1F',
      title: '에너지의 형태와 전환 (Energy Forms)',
      desc: '물·기름·철·벽돌을 가열·냉각하며 비열 차이와 열에너지 이동 방향을 실험합니다.',
      url: 'https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_ko.html'
    },
    {
      slug: 'diffusion',
      unitId: 'u3',
      unitLabel: 'Ⅲ단원 · 엔트로피',
      color: '#FF5A1F',
      title: '확산 (Diffusion)',
      desc: '칸막이를 제거했을 때 두 종류 기체 입자가 무질서하게 섞이며 엔트로피가 증가하는 과정을 관찰합니다.',
      url: 'https://phet.colorado.edu/sims/html/diffusion/latest/diffusion_ko.html'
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
