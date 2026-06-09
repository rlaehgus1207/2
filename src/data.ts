/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Profile, ThemeConfig } from './types';

export const initialProfile: Profile = {
  name: "김도현",
  englishName: "Dohyun Kim",
  title: "Frontend Engineer & UI/UX Designer",
  subTitle: "사용자 중심의 경험을 설계하고, 견고한 프론트엔드 아키텍처를 구축합니다.",
  avatarUrl: "", // 빈 문자열로 두면 이니셜 아바타가 표시되도록 구현
  aboutMe: "안녕하세요! 고품질의 코드와 아름다운 인터페이스의 조화를 탐구하는 프론트엔드 개발자 김도현입니다. 단순한 기능 구현을 넘어, 사용자가 마주하는 첫인상과 유연한 인터랙션을 설계하는 데 깊은 관심을 두고 있습니다. 효율적이고 재사용 가능한 컴포넌트 설계, 직관적인 UI/UX 흐름 기획, 그리고 빠른 로딩 속도와 최적화에 전문성을 보유하고 있습니다.",
  motto: "“좋은 소프트웨어는 기술적 완성도와 사용자 감동의 교차점에서 태어납니다.”",
  contact: {
    email: "dohyun.kim1212@gmail.com",
    phone: "010-1234-5678",
    github: "github.com/dohyun-kim",
    blog: "velog.io/@dohyun_dev",
    linkedin: "linkedin.com/in/dohyun-dev"
  },
  skills: [
    {
      id: "skill-1",
      category: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: 5 },
        { name: "TypeScript", level: 5 },
        { name: "Tailwind CSS", level: 5 },
        { name: "Redux / Zustand", level: 4 },
        { name: "HTML5 / CSS3", level: 5 }
      ]
    },
    {
      id: "skill-2",
      category: "Collaboration & Tools",
      skills: [
        { name: "Git & GitHub", level: 5 },
        { name: "Figma (UI/UX Design)", level: 4 },
        { name: "Vite / Webpack", level: 4 },
        { name: "Docker", level: 3 }
      ]
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "(주)넥스트웨이브 솔루션즈",
      role: "프론트엔드 개발 리드",
      period: "2024.03 ~ 현재",
      description: "인공지능 기반 분석 대시보드 및 협업 플랫폼 웹 제품 개발",
      achievements: [
        "Vite 기반 레거시 마이그레이션을 통해 빌드 속도 65% 개선",
        "디자인 시스템 구축 및 공유 컴포넌트 패키지화로 UI 개발 생산성 40% 향상",
        "실시간 웹소켓 데이터 차트 렌더링 최적화로 브라우저 메모리 부하 30% 감소"
      ]
    },
    {
      id: "exp-2",
      company: "블루큐브 테크놀로지",
      role: "주니어 프론트엔드 개발자",
      period: "2022.01 ~ 2024.02",
      description: "반응형 웹 사이트 및 사내 데이터 시각화 어드민 도구 개발 및 유지보수",
      achievements: [
        "React Query 도입으로 API 상태 관리 간소화 및 네트워크 요청 중복 제거",
        "접근성 가이드라인(WCAG 2.1) 준수 작업을 통해 시각장애인 편의성 대폭 개선"
      ]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "TaskFlow: 협업 도구 보드 서비스",
      period: "2024.05 ~ 2024.12",
      description: "칸반 보드와 캘린더, 실시간 문서 협업이 유기적으로 연결된 올인원 원격 근무 플랫폼입니다.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Dnd-Kit"],
      highlights: [
        "Drag & Drop 기반 칸반 리스트 정렬 및 카드 이동 기능 완벽 구현",
        "실시간 협업을 위한 텍스트 에디터 동기화 모듈 개발",
        "반응형 레이아웃 설계로 모바일, 태블릿, 데스크톱 일관된 UI 제공"
      ],
      links: [
        { label: "GitHub", url: "https://github.com" },
        { label: "Live Demo", url: "https://example.com" }
      ]
    },
    {
      id: "proj-2",
      title: "Artistic Canvas: AI 아트 생성 대시보드",
      period: "2024.01 ~ 2024.04",
      description: "다양한 스타일 필터와 텍스트 프롬프트를 조합하여 예술적인 웹 배너와 리소스를 가공하는 창작 공간입니다.",
      tags: ["Next.js", "Gemini API", "Tailwind CSS", "Framer Motion"],
      highlights: [
        "Gemini 3.5 Flash 및 이미지 모델 API 연동을 통한 완성도 높은 배너 생성 프레임워크",
        "레이어 컴포넌트를 이용한 사용자 중심 가공 캔버스 환경 제공",
        "Framer Motion을 활용한 부드러운 전환 및 모달 인터랙션"
      ],
      links: [
        { label: "Live Demo", url: "https://example.com" }
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "한국과학기술대학교",
      major: "컴퓨터공학과 학사",
      period: "2017.03 ~ 2023.02",
      status: "졸업"
    }
  ]
};

export const themes: ThemeConfig[] = [
  {
    id: 'bold-typography',
    name: 'Bold Typography (블랙 & 네온)',
    bgClass: 'bg-[#0A0A0A] text-[#F5F5F5]',
    cardClass: 'bg-[#121212] border border-white/10 shadow-none hover:border-[#E2FF00]/40 transition-all duration-300',
    textPrimaryClass: 'text-[#F5F5F5]',
    textSecondaryClass: 'text-neutral-400',
    tabActiveClass: 'bg-[#E2FF00] text-[#0A0A0A] font-extrabold',
    accentColor: '#E2FF00', // Brutalist Neon Yellow
    tagClass: 'bg-white/5 text-neutral-350 border-white/10 hover:bg-[#E2FF00] hover:text-black transition-colors'
  },
  {
    id: 'modern-slate',
    name: 'Modern Slate (네이비 & 그레이)',
    bgClass: 'bg-zinc-50 text-zinc-900',
    cardClass: 'bg-white border border-zinc-200/80 shadow-sm',
    textPrimaryClass: 'text-zinc-900',
    textSecondaryClass: 'text-zinc-500',
    tabActiveClass: 'bg-zinc-900 text-white',
    accentColor: '#3b82f6', // blue
    tagClass: 'bg-zinc-100 text-zinc-800 border-zinc-200'
  },
  {
    id: 'swiss-minimal',
    name: 'Swiss Minimal (레드 & 퓨어 화이트)',
    bgClass: 'bg-stone-50 text-stone-900',
    cardClass: 'bg-white border border-stone-200 shadow-sm',
    textPrimaryClass: 'text-stone-900',
    textSecondaryClass: 'text-stone-500',
    tabActiveClass: 'bg-rose-600 text-white',
    accentColor: '#e11d48', // rose-600
    tagClass: 'bg-rose-50 text-rose-700 border-rose-200'
  },
  {
    id: 'forest-warm',
    name: 'Forest Warm (카키 & 올리브 가든)',
    bgClass: 'bg-[#fcfbf9] text-emerald-950',
    cardClass: 'bg-[#faf8f4] border border-[#eaddca] shadow-sm',
    textPrimaryClass: 'text-emerald-950',
    textSecondaryClass: 'text-emerald-800/70',
    tabActiveClass: 'bg-emerald-800 text-amber-50',
    accentColor: '#065f46', // emerald-800
    tagClass: 'bg-emerald-50 text-emerald-800 border-emerald-100'
  },
  {
    id: 'indigo-cyber',
    name: 'Indigo Cyber (미드나잇 다크 테마)',
    bgClass: 'bg-slate-950 text-slate-100',
    cardClass: 'bg-slate-900 border border-slate-800 shadow-lg',
    textPrimaryClass: 'text-white',
    textSecondaryClass: 'text-slate-400',
    tabActiveClass: 'bg-indigo-600 text-white',
    accentColor: '#6366f1', // indigo-500
    tagClass: 'bg-indigo-950/50 text-indigo-300 border-indigo-900'
  }
];
