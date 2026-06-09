/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  User, Mail, Code, Briefcase, Layers, GraduationCap, 
  Plus, Trash2, RotateCcw, AlertCircle, Sparkles, Check
} from 'lucide-react';
import { Profile, Project, Experience, Education, SkillGroup } from '../types';

interface PortfolioEditorProps {
  profile: Profile;
  onChange: (updatedProfile: Profile) => void;
  onReset: () => void;
}

type EditorTab = 'profile' | 'contact' | 'skills' | 'experience' | 'projects' | 'education';

export default function PortfolioEditor({ profile, onChange, onReset }: PortfolioEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [successMsg, setSuccessMsg] = useState<string>('');

  const triggerSuccessMsg = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 2000);
  };

  // Helper to update specific root fields
  const handleFieldChange = (field: keyof Profile, value: any) => {
    onChange({ ...profile, [field]: value });
  };

  // Helper to update nested contact fields
  const handleContactChange = (field: keyof Profile['contact'], value: string) => {
    onChange({
      ...profile,
      contact: { ...profile.contact, [field]: value }
    });
  };

  // Skill Management
  const handleAddSkillGroup = () => {
    const newGroupId = `skill-${Date.now()}`;
    const newGroup: SkillGroup = {
      id: newGroupId,
      category: "새 분야 (예: Backend)",
      skills: [{ name: "새 스택", level: 3 }]
    };
    onChange({
      ...profile,
      skills: [...profile.skills, newGroup]
    });
    triggerSuccessMsg("기술 스택 그룹이 추가되었습니다.");
  };

  const handleRemoveSkillGroup = (groupId: string) => {
    onChange({
      ...profile,
      skills: profile.skills.filter(g => g.id !== groupId)
    });
    triggerSuccessMsg("기술 스택 그룹이 제거되었습니다.");
  };

  const handleUpdateSkillGroupCategory = (groupId: string, newCategory: string) => {
    onChange({
      ...profile,
      skills: profile.skills.map(g => g.id === groupId ? { ...g, category: newCategory } : g)
    });
  };

  const handleAddSkillToGroup = (groupId: string) => {
    onChange({
      ...profile,
      skills: profile.skills.map(g => {
        if (g.id === groupId) {
          return {
            ...g,
            skills: [...g.skills, { name: "새로운 기술", level: 3 }]
          };
        }
        return g;
      })
    });
  };

  const handleRemoveSkillFromGroup = (groupId: string, skillIndex: number) => {
    onChange({
      ...profile,
      skills: profile.skills.map(g => {
        if (g.id === groupId) {
          return {
            ...g,
            skills: g.skills.filter((_, idx) => idx !== skillIndex)
          };
        }
        return g;
      })
    });
  };

  const handleUpdateSkillInGroup = (groupId: string, skillIndex: number, field: 'name' | 'level', value: any) => {
    onChange({
      ...profile,
      skills: profile.skills.map(g => {
        if (g.id === groupId) {
          const updatedSkills = g.skills.map((sk, idx) => {
            if (idx === skillIndex) {
              return { ...sk, [field]: value };
            }
            return sk;
          });
          return { ...g, skills: updatedSkills };
        }
        return g;
      })
    });
  };

  // Experience Management
  const handleAddExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      company: "새로운 회사명",
      role: "역할 / 직무",
      period: "2024.01 ~ 현재",
      description: "간단한 담당 업무 설명입니다.",
      achievements: ["팀에 어떠한 기여를 하고 성과를 내었는지 적어보세요."]
    };
    onChange({
      ...profile,
      experience: [...profile.experience, newExp]
    });
    triggerSuccessMsg("경력 사항이 추가되었습니다.");
  };

  const handleRemoveExperience = (id: string) => {
    onChange({
      ...profile,
      experience: profile.experience.filter(e => e.id !== id)
    });
    triggerSuccessMsg("경력 사항이 삭제되었습니다.");
  };

  const handleUpdateExperience = (id: string, field: keyof Experience, value: any) => {
    onChange({
      ...profile,
      experience: profile.experience.map(e => e.id === id ? { ...e, [field]: value } : e)
    });
  };

  const handleAddAchievement = (id: string) => {
    onChange({
      ...profile,
      experience: profile.experience.map(e => {
        if (e.id === id) {
          return {
            ...e,
            achievements: [...e.achievements, "새로운 성과 / 핵심 기여 항목"]
          };
        }
        return e;
      })
    });
  };

  const handleRemoveAchievement = (id: string, index: number) => {
    onChange({
      ...profile,
      experience: profile.experience.map(e => {
        if (e.id === id) {
          return {
            ...e,
            achievements: e.achievements.filter((_, idx) => idx !== index)
          };
        }
        return e;
      })
    });
  };

  const handleUpdateAchievement = (id: string, index: number, value: string) => {
    onChange({
      ...profile,
      experience: profile.experience.map(e => {
        if (e.id === id) {
          const updated = [...e.achievements];
          updated[index] = value;
          return { ...e, achievements: updated };
        }
        return e;
      })
    });
  };

  // Project Management
  const handleAddProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: "새 프로젝트명",
      period: "2024.01 ~ 2024.04",
      description: "프로젝트의 전반적인 컨셉과 목적을 적으세요.",
      tags: ["React", "TypeScript"],
      highlights: ["개발 시 핵심적인 성과 및 트러블 슈팅을 적으세요."],
      links: [{ label: "Live Demo", url: "https://example.com" }]
    };
    onChange({
      ...profile,
      projects: [...profile.projects, newProj]
    });
    triggerSuccessMsg("프로젝트가 추가되었습니다.");
  };

  const handleRemoveProject = (id: string) => {
    onChange({
      ...profile,
      projects: profile.projects.filter(p => p.id !== id)
    });
    triggerSuccessMsg("프로젝트가 삭제되었습니다.");
  };

  const handleUpdateProject = (id: string, field: keyof Project, value: any) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    });
  };

  const handleAddProjectHighlight = (id: string) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => {
        if (p.id === id) {
          return {
            ...p,
            highlights: [...p.highlights, "새로운 성과 혹은 세부 활동 사항"]
          };
        }
        return p;
      })
    });
  };

  const handleRemoveProjectHighlight = (id: string, index: number) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => {
        if (p.id === id) {
          return {
            ...p,
            highlights: p.highlights.filter((_, idx) => idx !== index)
          };
        }
        return p;
      })
    });
  };

  const handleUpdateProjectHighlight = (id: string, index: number, value: string) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => {
        if (p.id === id) {
          const updated = [...p.highlights];
          updated[index] = value;
          return { ...p, highlights: updated };
        }
        return p;
      })
    });
  };

  // Education Management
  const handleAddEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      school: "새로운 학교명",
      major: "학과 및 전공",
      period: "2018.03 ~ 2024.02",
      status: "졸업"
    };
    onChange({
      ...profile,
      education: [...profile.education, newEdu]
    });
    triggerSuccessMsg("학력 사항이 추가되었습니다.");
  };

  const handleRemoveEducation = (id: string) => {
    onChange({
      ...profile,
      education: profile.education.filter(e => e.id !== id)
    });
    triggerSuccessMsg("학력 사항이 삭제되었습니다.");
  };

  const handleUpdateEducation = (id: string, field: keyof Education, value: any) => {
    onChange({
      ...profile,
      education: profile.education.map(e => e.id === id ? { ...e, [field]: value } : e)
    });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm flex flex-col h-full" id="portfolio-editor-frame">
      {/* Editor Header */}
      <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" id="editor-header">
        <div className="flex items-center gap-2" id="editor-title">
          <span className="p-1.5 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
            <Sparkles size={16} />
          </span>
          <div>
            <h2 className="font-bold text-zinc-900 dark:text-white text-base">포트폴리오 빌더</h2>
            <p className="text-xs text-zinc-500">정보를 입력하면 실시간으로 오른쪽 양식에 업데이트됩니다.</p>
          </div>
        </div>
        
        {/* Reset Actions */}
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-1.5 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-xl text-xs hover:bg-zinc-50 dark:hover:bg-zinc-800 active:scale-95 transition-all self-start sm:self-center cursor-pointer font-medium"
          id="btn-reset-editor"
        >
          <RotateCcw size={13} />
          <span>김도현 템플릿 복원</span>
        </button>
      </div>

      {/* Editor Inner Tabs */}
      <div className="flex border-b border-zinc-100 dark:border-zinc-800 overflow-x-auto scrollbar-none bg-zinc-50/20" id="editor-tabs">
        {(
          [
            { id: 'profile', name: '기본 정보', icon: User },
            { id: 'contact', name: '연락처', icon: Mail },
            { id: 'skills', name: '기술 스택', icon: Code },
            { id: 'experience', name: '경력 사항', icon: Briefcase },
            { id: 'projects', name: '프로젝트', icon: Layers },
            { id: 'education', name: '학력', icon: GraduationCap },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4.5 py-3 text-xs font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                isActive 
                  ? 'border-zinc-900 text-zinc-900 dark:border-white dark:text-white bg-white/50' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
              }`}
              id={`editor-tab-btn-${tab.id}`}
            >
              <Icon size={14} />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Success Notification Bar */}
      {successMsg && (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 border-b border-emerald-100 dark:border-emerald-950/40 px-5 py-2.5 text-xs flex items-center gap-2 font-medium" id="editor-success-banner">
          <Check size={14} className="text-emerald-500" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Editor Form Viewport */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6 text-sm" id="editor-viewport">
        
        {/* 1. BASIC PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-4" id="pane-profile">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="grid-profile-names">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-name">한글 이름</label>
                <input 
                  type="text"
                  id="edit-name"
                  value={profile.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                  placeholder="예: 김도현"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-eng-name">영문 이름</label>
                <input 
                  type="text"
                  id="edit-eng-name"
                  value={profile.englishName}
                  onChange={(e) => handleFieldChange('englishName', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                  placeholder="예: Dohyun Kim"
                />
              </div>
            </div>

            <div className="space-y-1.5" id="box-edit-title">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-title">핵심 타이틀</label>
              <input 
                type="text"
                id="edit-title"
                value={profile.title}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                placeholder="예: Frontend Engineer & UI Designer"
              />
            </div>

            <div className="space-y-1.5" id="box-edit-motto">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-motto">나의 좌우명 / 슬로건</label>
              <input 
                type="text"
                id="edit-motto"
                value={profile.motto}
                onChange={(e) => handleFieldChange('motto', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                placeholder="예: '기술과 신뢰의 도약을 설계합니다.'"
              />
            </div>

            <div className="space-y-1.5" id="box-edit-avatar-url">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-avatar">프로필 사진 URL (비워두면 이니셜 카드)</label>
              <input 
                type="text"
                id="edit-avatar"
                value={profile.avatarUrl}
                onChange={(e) => handleFieldChange('avatarUrl', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                placeholder="https://example.com/avatar.jpg"
              />
            </div>

            <div className="space-y-1.5" id="box-edit-sub-title">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-subtitle">한 줄 요약 (서브타이틀)</label>
              <input 
                type="text"
                id="edit-subtitle"
                value={profile.subTitle}
                onChange={(e) => handleFieldChange('subTitle', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                placeholder="간결한 자기 소개 한 문장"
              />
            </div>

            <div className="space-y-1.5" id="box-edit-aboutme">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="edit-aboutme-text">자기 소개서 (About Me)</label>
              <textarea 
                id="edit-aboutme-text"
                rows={5}
                value={profile.aboutMe}
                onChange={(e) => handleFieldChange('aboutMe', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
                placeholder="개발하게 된 계기, 기술적 장점 및 비전을 풀어서 작성해주세요."
              />
            </div>
          </div>
        )}

        {/* 2. CONTACTS */}
        {activeTab === 'contact' && (
          <div className="space-y-4" id="pane-contact">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="grid-contact-fields">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="contact-email">이메일 주소</label>
                <input 
                  type="email"
                  id="contact-email"
                  value={profile.contact.email}
                  onChange={(e) => handleContactChange('email', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none"
                  placeholder="dohyun.kim1212@gmail.com"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="contact-phone">연락처 번호</label>
                <input 
                  type="text"
                  id="contact-phone"
                  value={profile.contact.phone}
                  onChange={(e) => handleContactChange('phone', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none"
                  placeholder="010-1234-5678"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="contact-github">GitHub 주소</label>
                <input 
                  type="text"
                  id="contact-github"
                  value={profile.contact.github}
                  onChange={(e) => handleContactChange('github', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none"
                  placeholder="github.com/dohyun-kim"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="contact-blog">블로그 / 벨로그 주소</label>
                <input 
                  type="text"
                  id="contact-blog"
                  value={profile.contact.blog}
                  onChange={(e) => handleContactChange('blog', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none"
                  placeholder="velog.io/@dohyun_dev"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300" htmlFor="contact-linkedin">LinkedIn 프로필 주소</label>
                <input 
                  type="text"
                  id="contact-linkedin"
                  value={profile.contact.linkedin}
                  onChange={(e) => handleContactChange('linkedin', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white text-sm focus:outline-none"
                  placeholder="linkedin.com/in/dohyun-dev"
                />
              </div>
            </div>
          </div>
        )}

        {/* 3. SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-6" id="pane-skills">
            <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/50 p-3 rounded-2xl" id="skills-action-header">
              <span className="text-xs text-zinc-500 font-medium">숙련도는 1부터 5까지 원형 도트로 우측에 표시됩니다.</span>
              <button 
                onClick={handleAddSkillGroup}
                className="flex items-center gap-1 text-xs font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-opacity-90 active:scale-95 transition-all"
                id="btn-add-skill-group"
              >
                <Plus size={14} />
                <span>스택 그룹 추가</span>
              </button>
            </div>

            <div className="space-y-4" id="skills-groups">
              {profile.skills.map((group) => (
                <div key={group.id} className="p-4 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-4 bg-zinc-50/10" id={`skill-edit-card-${group.id}`}>
                  <div className="flex justify-between items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-2" id={`skill-edit-card-head-${group.id}`}>
                    <input 
                      type="text"
                      value={group.category}
                      onChange={(e) => handleUpdateSkillGroupCategory(group.id, e.target.value)}
                      className="text-sm font-bold bg-transparent border-b border-dashed border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 px-1 py-0.5 focus:outline-none w-1/2 text-zinc-800 dark:text-zinc-100"
                      placeholder="그룹 대분류명"
                      id={`skill-edit-cat-${group.id}`}
                    />
                    <div className="flex gap-2" id={`skill-edit-group-actions-${group.id}`}>
                      <button 
                        onClick={() => handleAddSkillToGroup(group.id)}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 bg-blue-50 dark:bg-blue-950/20 px-2 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
                        id={`btn-add-skill-item-${group.id}`}
                      >
                        <Plus size={12} />
                        <span>추가</span>
                      </button>
                      <button 
                        onClick={() => handleRemoveSkillGroup(group.id)}
                        className="text-xs font-medium text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/20 p-1 rounded-lg cursor-pointer"
                        title="그룹 전체 삭제"
                        id={`btn-remove-skill-group-${group.id}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Individual Skills in Group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id={`skill-edit-items-grid-${group.id}`}>
                    {group.skills.map((sk, skIdx) => (
                      <div key={skIdx} className="flex items-center gap-2 p-2 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-100 dark:border-zinc-900 shadow-xs" id={`skill-edit-item-box-${group.id}-${skIdx}`}>
                        <input 
                          type="text"
                          value={sk.name}
                          onChange={(e) => handleUpdateSkillInGroup(group.id, skIdx, 'name', e.target.value)}
                          className="text-xs bg-transparent focus:outline-none flex-1 border-b border-transparent hover:border-zinc-200 focus:border-zinc-400 font-medium text-zinc-900 dark:text-white"
                          placeholder="기술명"
                          id={`skill-edit-name-input-${group.id}-${skIdx}`}
                        />
                        <select 
                          value={sk.level}
                          onChange={(e) => handleUpdateSkillInGroup(group.id, skIdx, 'level', parseInt(e.target.value))}
                          className="bg-zinc-100 dark:bg-zinc-900 text-xs px-1 py-0.5 rounded focus:outline-none font-bold"
                          id={`skill-edit-level-select-${group.id}-${skIdx}`}
                        >
                          <option value="1">Lvl 1</option>
                          <option value="2">Lvl 2</option>
                          <option value="3">Lvl 3</option>
                          <option value="4">Lvl 4</option>
                          <option value="5">Lvl 5 (전문가)</option>
                        </select>
                        <button 
                          onClick={() => handleRemoveSkillFromGroup(group.id, skIdx)}
                          className="text-rose-500 hover:text-rose-600 p-1 rounded cursor-pointer"
                          id={`btn-remove-skill-item-${group.id}-${skIdx}`}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                    {group.skills.length === 0 && (
                      <div className="col-span-2 text-center text-xs text-zinc-400 py-4" id={`skill-edit-empty-${group.id}`}>
                        등록된 기술이 없습니다. 우측 상단의 [추가] 버튼을 누르세요.
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. EXPERIENCE */}
        {activeTab === 'experience' && (
          <div className="space-y-6" id="pane-experience">
            <div className="flex justify-between items-center" id="exp-action-header">
              <span className="text-xs text-zinc-500">근무하셨거나 활동한 소속 단체를 추가해 주세요.</span>
              <button 
                onClick={handleAddExperience}
                className="flex items-center gap-1 text-xs font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-opacity-90 transition-all"
                id="btn-add-exp"
              >
                <Plus size={14} />
                <span>경력 추가</span>
              </button>
            </div>

            <div className="space-y-4" id="experiences">
              {profile.experience.map((exp) => (
                <div key={exp.id} className="p-4 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-4 bg-zinc-50/10" id={`exp-edit-card-${exp.id}`}>
                  <div className="flex justify-between items-start gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-2" id={`exp-edit-card-head-${exp.id}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1" id={`exp-edit-grid-${exp.id}`}>
                      <input 
                        type="text"
                        value={exp.company}
                        onChange={(e) => handleUpdateExperience(exp.id, 'company', e.target.value)}
                        className="text-xs font-extrabold focus:outline-none border-b border-transparent hover:border-zinc-200 p-0.5 font-sans"
                        placeholder="회사명 또는 제휴처"
                        id={`exp-edit-company-${exp.id}`}
                      />
                      <input 
                        type="text"
                        value={exp.role}
                        onChange={(e) => handleUpdateExperience(exp.id, 'role', e.target.value)}
                        className="text-xs font-medium focus:outline-none border-b border-transparent hover:border-zinc-200 p-0.5 text-blue-600 dark:text-blue-400"
                        placeholder="담당 역할 (예: FE 개발자)"
                        id={`exp-edit-role-${exp.id}`}
                      />
                      <input 
                        type="text"
                        value={exp.period}
                        onChange={(e) => handleUpdateExperience(exp.id, 'period', e.target.value)}
                        className="text-xs text-zinc-500 font-mono focus:outline-none border-b border-transparent hover:border-zinc-200 p-0.5"
                        placeholder="근무 기간 (예: 2023.01 ~ 2024.01)"
                        id={`exp-edit-period-${exp.id}`}
                      />
                    </div>
                    <button 
                      onClick={() => handleRemoveExperience(exp.id)}
                      className="text-xs text-rose-500 hover:text-rose-600 bg-rose-50 dark:bg-rose-950/20 p-1.5 rounded-lg cursor-pointer"
                      title="이 경력 삭제"
                      id={`btn-remove-exp-${exp.id}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <div className="space-y-1.5" id={`exp-edit-desc-box-${exp.id}`}>
                    <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-400">약식 개요</label>
                    <input 
                      type="text"
                      value={exp.description}
                      onChange={(e) => handleUpdateExperience(exp.id, 'description', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                      placeholder="회사나 조직의 주요 성격 설명"
                      id={`exp-edit-desc-${exp.id}`}
                    />
                  </div>

                  {/* Achievements bullet list */}
                  <div className="space-y-2" id={`exp-edit-achievements-${exp.id}`}>
                    <div className="flex justify-between items-center" id={`exp-edit-achv-header-${exp.id}`}>
                      <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-400">핵심 기여 성과 (경력 불렛)</label>
                      <button 
                        onClick={() => handleAddAchievement(exp.id)}
                        className="text-[11px] text-zinc-600 hover:text-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded cursor-pointer"
                        id={`btn-add-exp-achv-${exp.id}`}
                      >
                        불렛 항목 추가
                      </button>
                    </div>

                    <div className="space-y-1.5" id={`exp-edit-achv-list-${exp.id}`}>
                      {exp.achievements.map((ach, idx) => (
                        <div key={idx} className="flex gap-2 items-center" id={`exp-edit-achv-row-${exp.id}-${idx}`}>
                          <span className="text-zinc-400 font-mono text-xs">·</span>
                          <input 
                            type="text"
                            value={ach}
                            onChange={(e) => handleUpdateAchievement(exp.id, idx, e.target.value)}
                            className="flex-1 text-xs px-2.5 py-1 rounded-lg border border-zinc-150 dark:border-zinc-800"
                            placeholder="상세 개발 업적"
                            id={`exp-edit-achv-input-${exp.id}-${idx}`}
                          />
                          <button 
                            onClick={() => handleRemoveAchievement(exp.id, idx)}
                            className="text-rose-500 hover:text-rose-600 p-1"
                            id={`btn-remove-exp-achv-${exp.id}-${idx}`}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6" id="pane-projects">
            <div className="flex justify-between items-center" id="projects-action-header">
              <span className="text-xs text-zinc-500">대표 프로젝트나 패키지를 등록하여 매력을 뽐내보세요.</span>
              <button 
                onClick={handleAddProject}
                className="flex items-center gap-1 text-xs font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-opacity-90 transition-all"
                id="btn-add-project"
              >
                <Plus size={14} />
                <span>프로젝트 추가</span>
              </button>
            </div>

            <div className="space-y-6" id="projects-list-edit">
              {profile.projects.map((proj) => (
                <div key={proj.id} className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-3xl space-y-4 bg-zinc-50/10" id={`proj-edit-card-${proj.id}`}>
                  <div className="flex justify-between items-start gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-2" id={`proj-edit-card-head-${proj.id}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1" id={`proj-edit-basic-grid-${proj.id}`}>
                      <input 
                        type="text"
                        value={proj.title}
                        onChange={(e) => handleUpdateProject(proj.id, 'title', e.target.value)}
                        className="text-xs font-bold focus:outline-none border-b border-transparent hover:border-zinc-200 p-0.5"
                        placeholder="프로젝트 타이틀"
                        id={`proj-edit-title-${proj.id}`}
                      />
                      <input 
                        type="text"
                        value={proj.period}
                        onChange={(e) => handleUpdateProject(proj.id, 'period', e.target.value)}
                        className="text-xs font-mono text-zinc-500 focus:outline-none border-b border-transparent hover:border-zinc-200 p-0.5"
                        placeholder="수행 기간 (예: 2024.05 ~ 현재)"
                        id={`proj-edit-period-${proj.id}`}
                      />
                    </div>
                    <button 
                      onClick={() => handleRemoveProject(proj.id)}
                      className="text-xs text-rose-500 hover:text-rose-600 bg-rose-50 dark:bg-rose-950/20 p-1.5 rounded-lg cursor-pointer"
                      title="이 프로젝트 삭제"
                      id={`btn-remove-proj-${proj.id}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <div className="space-y-1.5" id={`proj-edit-desc-box-${proj.id}`}>
                    <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-400">대표 한 줄 소개</label>
                    <textarea 
                      rows={2}
                      value={proj.description}
                      onChange={(e) => handleUpdateProject(proj.id, 'description', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 text-zinc-950 dark:text-white"
                      placeholder="제품의 실체와 목적을 작성"
                      id={`proj-edit-desc-${proj.id}`}
                    />
                  </div>

                  <div className="space-y-1.5" id={`proj-edit-tags-box-${proj.id}`}>
                    <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-400">사용 기술 스택 태그 (쉼표로 구분)</label>
                    <input 
                      type="text"
                      value={proj.tags.join(', ')}
                      onChange={(e) => handleUpdateProject(proj.id, 'tags', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                      className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 font-mono text-zinc-950 dark:text-white"
                      placeholder="React, TypeScript, CSS"
                      id={`proj-edit-tags-${proj.id}`}
                    />
                  </div>

                  {/* Highlights Bullet management */}
                  <div className="space-y-2" id={`proj-edit-highlights-box-${proj.id}`}>
                    <div className="flex justify-between items-center" id={`proj-edit-hl-header-${proj.id}`}>
                      <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-400">프로젝트 핵심 업적 / 직무 기여</label>
                      <button 
                        onClick={() => handleAddProjectHighlight(proj.id)}
                        className="text-[11px] text-zinc-600 hover:text-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded cursor-pointer"
                        id={`btn-add-proj-hl-${proj.id}`}
                      >
                        항목 추가
                      </button>
                    </div>
                    <div className="space-y-1.5" id={`proj-edit-hl-list-${proj.id}`}>
                      {proj.highlights.map((chk, index) => (
                        <div key={index} className="flex gap-2 items-center" id={`proj-edit-hl-row-${proj.id}-${index}`}>
                          <span className="text-zinc-400 font-bold text-xs">✓</span>
                          <input 
                            type="text"
                            value={chk}
                            onChange={(e) => handleUpdateProjectHighlight(proj.id, index, e.target.value)}
                            className="flex-1 text-xs px-2.5 py-1 rounded-lg border border-zinc-150 dark:border-zinc-800"
                            placeholder="성과 설명"
                            id={`proj-edit-hl-input-${proj.id}-${index}`}
                          />
                          <button 
                            onClick={() => handleRemoveProjectHighlight(proj.id, index)}
                            className="text-rose-500 hover:text-rose-600 p-1"
                            id={`btn-remove-proj-hl-${proj.id}-${index}`}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. EDUCATION */}
        {activeTab === 'education' && (
          <div className="space-y-6" id="pane-education">
            <div className="flex justify-between items-center" id="edu-action-header">
              <span className="text-xs text-zinc-500">최종 학력 및 수료한 전문 과정을 나타내세요.</span>
              <button 
                onClick={handleAddEducation}
                className="flex items-center gap-1 text-xs font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-opacity-90 transition-all font-semibold"
                id="btn-add-edu"
              >
                <Plus size={14} />
                <span>학력 사항 추가</span>
              </button>
            </div>

            <div className="space-y-3" id="edu-list-edit">
              {profile.education.map((edu) => (
                <div key={edu.id} className="p-4 border border-zinc-150 dark:border-zinc-800 rounded-2xl bg-zinc-50/10 space-y-3" id={`edu-edit-card-${edu.id}`}>
                  <div className="flex justify-between items-start gap-4" id={`edu-edit-card-head-${edu.id}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1" id={`edu-edit-grid-${edu.id}`}>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-400">학교명</label>
                        <input 
                          type="text"
                          value={edu.school}
                          onChange={(e) => handleUpdateEducation(edu.id, 'school', e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850"
                          placeholder="학교 / 교육처 이름"
                          id={`edu-edit-school-${edu.id}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-400">전공 및 입학학과</label>
                        <input 
                          type="text"
                          value={edu.major}
                          onChange={(e) => handleUpdateEducation(edu.id, 'major', e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850"
                          placeholder="전공 / 세부 이수 분야"
                          id={`edu-edit-major-${edu.id}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-400">재학 기간</label>
                        <input 
                          type="text"
                          value={edu.period}
                          onChange={(e) => handleUpdateEducation(edu.id, 'period', e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850 font-mono"
                          placeholder="기간 (예: 2018.03 ~ 2024.02)"
                          id={`edu-edit-period-${edu.id}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-400">상태 (졸업, 재학, 수료 등)</label>
                        <input 
                          type="text"
                          value={edu.status}
                          onChange={(e) => handleUpdateEducation(edu.id, 'status', e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850"
                          placeholder="졸업, 졸업예정, 재학 등"
                          id={`edu-edit-status-${edu.id}`}
                        />
                      </div>
                    </div>

                    <button 
                      onClick={() => handleRemoveEducation(edu.id)}
                      className="text-xs text-rose-500 hover:text-rose-600 bg-rose-50 dark:bg-rose-950/20 p-1.5 rounded-lg cursor-pointer"
                      title="학력 삭제"
                      id={`btn-remove-edu-${edu.id}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
