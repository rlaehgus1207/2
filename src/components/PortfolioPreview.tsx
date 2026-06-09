/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, Phone, Github, Globe, Linkedin, Code, Briefcase, 
  GraduationCap, ExternalLink, Award, Sparkles, Layers, ArrowUpRight
} from 'lucide-react';
import { Profile, ThemeConfig } from '../types';

interface PortfolioPreviewProps {
  profile: Profile;
  selectedTheme: ThemeConfig;
  layoutMode: 'standard' | 'modern' | 'clean';
}

export default function PortfolioPreview({ profile, selectedTheme, layoutMode }: PortfolioPreviewProps) {
  const [projectFilter, setProjectFilter] = useState<string>('All');

  // Gather all unique tags from projects
  const allProjectTags = ['All', ...Array.from(new Set(profile.projects.flatMap(p => p.tags)))];

  const filteredProjects = projectFilter === 'All'
    ? profile.projects
    : profile.projects.filter(p => p.tags.includes(projectFilter));

  const initialLetter = profile.name ? profile.name.charAt(0) : 'K';
  
  const isBoldBrutalist = selectedTheme.id === 'bold-typography';
  const titleClass = isBoldBrutalist 
    ? 'text-base md:text-lg font-bold font-display uppercase tracking-[0.15em] text-[#F5F5F5]' 
    : `text-xl font-bold tracking-tight ${selectedTheme.textPrimaryClass}`;

  // Helper to render skill level dots
  const renderSkillLevel = (level: number) => {
    return (
      <div className="flex gap-1" id={`skill-level-${level}`}>
        {[1, 2, 3, 4, 5].map((dot) => (
          <span 
            key={dot}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              dot <= level 
                ? 'bg-current opacity-90' 
                : 'bg-zinc-200 dark:bg-zinc-700 opacity-30'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full relative" id="portfolio-preview-container">
      {/* Decorative colored glow on background depending on theme */}
      <div 
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none transition-all duration-500"
        style={{ backgroundColor: selectedTheme.accentColor }}
      />
      <div 
        className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none transition-all duration-500"
        style={{ backgroundColor: selectedTheme.accentColor }}
      />

      <div className="max-w-4xl mx-auto space-y-12 pb-16" id="portfolio-preview-content">
        
        {/* ================= HERO SECTION ================= */}
        <motion.header 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`p-8 md:p-12 rounded-3xl ${selectedTheme.cardClass} relative overflow-hidden`}
          id="hero-section"
        >
          {selectedTheme.id === 'bold-typography' ? (
            /* ================= BOLD TYPOGRAPHY BRUTALIST STYLE ================= */
            <div className="relative z-10 flex flex-col gap-8 text-left" id="hero-inner-bold">
              {/* Top Rail metadata */}
              <div className="flex justify-between items-center pb-4 border-b border-white/10 text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase" id="bold-top-meta">
                <span>PORTFOLIO / 2026</span>
                <span className="text-[#E2FF00] font-sans font-bold flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-[#E2FF00] rounded-full animate-ping"></span>Available for Projects</span>
              </div>

              {/* Giant Typography layout */}
              <div className="space-y-4" id="bold-title-block">
                <span className="inline-block text-xs font-bold text-[#E2FF00] tracking-[0.3em] uppercase" id="bold-sub-role">
                  {profile.title || "Creative Developer & Designer"}
                </span>
                
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-display tracking-tighter uppercase leading-[0.85] text-[#F5F5F5] break-words" id="profile-name">
                  {profile.name || "KIM MIN JUN"}
                </h1>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-white/10 animate-fade-in" id="bold-intro-grid">
                <div className="md:col-span-7" id="bold-about-col">
                  <p className="text-sm md:text-base leading-relaxed text-neutral-300 font-light" id="profile-subtitle">
                    {profile.subTitle} {profile.aboutMe ? `— ${profile.aboutMe.substring(0, 150)}...` : ''}
                  </p>
                </div>
                
                <div className="md:col-span-5 flex flex-col justify-end space-y-3" id="bold-motto-col">
                  {profile.motto && (
                    <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl" id="bold-motto-card">
                      <span className="text-[9px] uppercase tracking-widest text-[#E2FF00] block mb-1">Motto</span>
                      <p className="text-xs font-mono italic text-neutral-300">{profile.motto}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* ================= ORIGINAL STYLE FOR OTHER THEMES ================= */
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center" id="hero-inner">
              {/* Profile Avatar / Initial */}
              <div className="relative" id="avatar-container">
                {profile.avatarUrl ? (
                  <img 
                    referrerPolicy="no-referrer"
                    src={profile.avatarUrl} 
                    alt={profile.name} 
                    className="w-28 h-28 md:w-32 md:h-32 rounded-2xl object-cover shadow-md border-2"
                    style={{ borderColor: selectedTheme.accentColor }}
                    id="avatar-image"
                  />
                ) : (
                  <div 
                    className="w-28 h-28 md:w-32 md:h-32 rounded-2xl text-white flex items-center justify-center font-bold text-4xl shadow-md relative group overflow-hidden"
                    style={{ 
                      background: `linear-gradient(135deg, ${selectedTheme.accentColor}dd, ${selectedTheme.accentColor})` 
                    }}
                    id="avatar-placeholder"
                  >
                    <span className="relative z-10">{initialLetter}</span>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                )}
                {/* Floating icon */}
                <div 
                  className="absolute -bottom-2 -right-2 p-2 rounded-xl text-white shadow-md flex items-center justify-center"
                  style={{ backgroundColor: selectedTheme.accentColor }}
                  id="floating-icon"
                >
                  <Sparkles size={16} />
                </div>
              </div>

              {/* Profile Info */}
              <div className="text-center md:text-left flex-1 space-y-3" id="profile-info">
                <div className="space-y-1" id="profile-names">
                  <div className="flex flex-col md:flex-row md:items-baseline md:gap-3 justify-center md:justify-start">
                    <h1 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${selectedTheme.textPrimaryClass}`} id="profile-name">
                      {profile.name || "이름 없음"}
                    </h1>
                    <span className="text-sm font-medium tracking-wider text-neutral-400 dark:text-neutral-500 uppercase" id="english-name">
                      {profile.englishName}
                    </span>
                  </div>
                  <p 
                    className="text-lg md:text-xl font-semibold tracking-tight inline-block"
                    style={{ color: selectedTheme.accentColor }}
                    id="profile-title"
                  >
                    {profile.title || "타이틀이 정의되지 않았습니다."}
                  </p>
                </div>

                <p className={`text-sm md:text-base leading-relaxed max-w-2xl font-normal opacity-85`} id="profile-subtitle">
                  {profile.subTitle}
                </p>

                {profile.motto && (
                  <div 
                    className="py-1 px-3 inline-block rounded-lg text-xs font-mono font-medium opacity-80 border"
                    style={{ 
                      borderColor: `${selectedTheme.accentColor}1f`,
                      backgroundColor: `${selectedTheme.accentColor}0a`,
                      color: selectedTheme.accentColor
                    }}
                    id="profile-motto"
                  >
                    {profile.motto}
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.header>

        {/* ================= CONTACT BAR ================= */}
        <div className={`p-4 md:py-4 md:px-8 rounded-2xl ${selectedTheme.cardClass} flex flex-wrap justify-center md:justify-between items-center gap-4 text-xs md:text-sm font-mono`} id="contact-bar">
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start" id="contact-list">
            {profile.contact.email && (
              <a 
                href={`mailto:${profile.contact.email}`}
                className="flex items-center gap-1.5 opacity-75 hover:opacity-100 transition-opacity"
                id="contact-email"
              >
                <Mail size={14} style={{ color: selectedTheme.accentColor }} />
                <span>{profile.contact.email}</span>
              </a>
            )}
            {profile.contact.phone && (
              <span className="flex items-center gap-1.5 opacity-75" id="contact-phone">
                <Phone size={14} style={{ color: selectedTheme.accentColor }} />
                <span>{profile.contact.phone}</span>
              </span>
            )}
          </div>
          <div className="flex gap-4" id="social-links">
            {profile.contact.github && (
              <a 
                href={`https://${profile.contact.github.replace('https://', '')}`}
                target="_blank" 
                rel="noreferrer"
                className="p-1 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center gap-1 opacity-80 hover:opacity-100 hover:scale-105 transition-all text-xs"
                id="github-link"
              >
                <Github size={13} />
                <span>GitHub</span>
              </a>
            )}
            {profile.contact.blog && (
              <a 
                href={`https://${profile.contact.blog.replace('https://', '')}`}
                target="_blank" 
                rel="noreferrer"
                className="p-1 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center gap-1 opacity-80 hover:opacity-100 hover:scale-105 transition-all text-xs"
                id="blog-link"
              >
                <Globe size={13} />
                <span>Blog</span>
              </a>
            )}
            {profile.contact.linkedin && (
              <a 
                href={`https://${profile.contact.linkedin.replace('https://', '')}`}
                target="_blank" 
                rel="noreferrer"
                className="p-1 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center gap-1 opacity-80 hover:opacity-100 hover:scale-105 transition-all text-xs"
                id="linkedin-link"
              >
                <Linkedin size={13} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        {/* ================= GRID OR COLUMN SECTIONS ================= */}
        <div className={`grid gap-8 ${layoutMode === 'modern' ? 'md:grid-cols-3' : 'grid-cols-1'}`} id="portfolio-body-grid">
          
          {/* Main Area or Left Sidebar */}
          <div className={`space-y-12 ${layoutMode === 'modern' ? 'md:col-span-2' : ''}`} id="main-area">
            
            {/* ABOUT ME SECTION */}
            {profile.aboutMe && (
              <section className="space-y-4" id="section-aboutme">
                <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800/80 pb-2" id="about-title-container">
                  <span className={`p-1.5 rounded-lg ${isBoldBrutalist ? 'text-[#0A0A0A] font-extrabold' : 'text-white'}`} style={{ backgroundColor: selectedTheme.accentColor }}>
                    <Code size={16} />
                  </span>
                  <h2 className={titleClass} id="about-title">About Me</h2>
                </div>
                <div className={`p-6 rounded-2xl ${selectedTheme.cardClass} shadow-sm leading-relaxed text-sm md:text-base opacity-90`} id="about-me-content">
                  {profile.aboutMe.split('\n').map((para, i) => (
                    <p key={i} className={i > 0 ? 'mt-3' : ''}>{para}</p>
                  ))}
                </div>
              </section>
            )}

            {/* EXPERIENCE / CAREER SECTION */}
            {profile.experience && profile.experience.length > 0 && (
              <section className="space-y-4" id="section-experience">
                <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800/80 pb-2" id="exp-title-container">
                  <span className={`p-1.5 rounded-lg ${isBoldBrutalist ? 'text-[#0A0A0A] font-extrabold' : 'text-white'}`} style={{ backgroundColor: selectedTheme.accentColor }}>
                    <Briefcase size={16} />
                  </span>
                  <h2 className={titleClass} id="exp-title">Experience</h2>
                </div>
                <div className="space-y-6" id="experiences">
                  {profile.experience.map((exp, index) => (
                    <div 
                      key={exp.id}
                      className={`p-6 rounded-2xl ${selectedTheme.cardClass} relative group hover:shadow-md transition-all duration-300`}
                      id={`exp-card-${exp.id}`}
                    >
                      {/* Sub-accent decorative bar */}
                      <div 
                        className="absolute left-0 top-6 bottom-6 w-1 rounded-r-lg"
                        style={{ backgroundColor: selectedTheme.accentColor }}
                      />
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 pl-2" id={`exp-header-${exp.id}`}>
                        <div>
                          <h3 className={`text-lg font-bold tracking-tight ${selectedTheme.textPrimaryClass}`} id={`exp-comp-${exp.id}`}>
                            {exp.company}
                          </h3>
                          <p onClick={() => {}} className="text-sm font-medium" style={{ color: selectedTheme.accentColor }} id={`exp-role-${exp.id}`}>
                            {exp.role}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-medium py-1 px-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 opacity-80" id={`exp-period-${exp.id}`}>
                          {exp.period}
                        </span>
                      </div>
                      <p className={`mt-3 text-sm ${selectedTheme.textSecondaryClass} pl-2 line-clamp-2`} id={`exp-desc-${exp.id}`}>
                        {exp.description}
                      </p>
                      
                      {exp.achievements && exp.achievements.length > 0 && (
                        <ul className="mt-4 space-y-1.5 pl-2 text-sm" id={`exp-achv-${exp.id}`}>
                          {exp.achievements.map((ach, idx) => (
                            <li key={idx} className="flex items-start gap-2 opacity-90" id={`exp-achv-item-${exp.id}-${idx}`}>
                              <span className="text-xs mt-1.5" style={{ color: selectedTheme.accentColor }}>✦</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PROJECTS SECTION */}
            {profile.projects && profile.projects.length > 0 && (
              <section className="space-y-4" id="section-projects">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-2" id="projects-title-row">
                  <div className="flex items-center gap-2" id="projects-title-container">
                    <span className={`p-1.5 rounded-lg ${isBoldBrutalist ? 'text-[#0A0A0A] font-extrabold' : 'text-white'}`} style={{ backgroundColor: selectedTheme.accentColor }}>
                      <Layers size={16} />
                    </span>
                    <h2 className={titleClass} id="projects-title">Projects</h2>
                  </div>
                  
                  {/* Category Filter Tabs */}
                  <div className="flex flex-wrap gap-1 bg-neutral-100 dark:bg-neutral-900 p-1 rounded-xl self-start sm:self-center overflow-x-auto text-xs" id="project-filters">
                    {allProjectTags.slice(0, 5).map(tag => (
                      <button
                        key={tag}
                        onClick={() => setProjectFilter(tag)}
                        className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                          projectFilter === tag
                            ? selectedTheme.tabActiveClass + ' shadow-smScale-105 font-semibold'
                            : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'
                        }`}
                        id={`filter-btn-${tag}`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-1" id="projects-list">
                  {filteredProjects.map((proj) => (
                    <motion.div 
                      layout
                      key={proj.id}
                      className={`p-6 rounded-2xl ${selectedTheme.cardClass} flex flex-col justify-between group hover:shadow-md transition-all duration-300 relative overflow-hidden`}
                      id={`project-card-${proj.id}`}
                    >
                      <div className="space-y-3" id={`project-card-body-${proj.id}`}>
                        <div className="flex justify-between items-start gap-4" id={`project-card-head-${proj.id}`}>
                          <div>
                            <h3 className={`text-lg font-bold tracking-tight group-hover:text-blue-500 transition-colors ${selectedTheme.textPrimaryClass}`} id={`project-title-${proj.id}`}>
                              {proj.title}
                            </h3>
                            <span className="text-xs font-mono font-medium opacity-60" id={`project-period-${proj.id}`}>
                              {proj.period}
                            </span>
                          </div>

                          <div className="flex gap-2" id={`project-links-${proj.id}`}>
                            {proj.links && proj.links.map((link, idx) => (
                              <a 
                                key={idx}
                                href={link.url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 opacity-80 hover:opacity-100 transition-all text-xs flex items-center gap-1"
                                id={`project-link-${proj.id}-${idx}`}
                              >
                                <span className="font-mono">{link.label}</span>
                                <ArrowUpRight size={11} />
                              </a>
                            ))}
                          </div>
                        </div>

                        <p className={`text-sm tracking-tight ${selectedTheme.textSecondaryClass} line-clamp-3`} id={`project-desc-${proj.id}`}>
                          {proj.description}
                        </p>

                        {/* Smart Highlights */}
                        {proj.highlights && proj.highlights.length > 0 && (
                          <div className="space-y-1" id={`project-highlights-${proj.id}`}>
                            {proj.highlights.map((high, idx) => (
                              <div key={idx} className="flex gap-2 items-start text-xs opacity-90" id={`project-highlight-item-${proj.id}-${idx}`}>
                                <span className="font-bold" style={{ color: selectedTheme.accentColor }}>✓</span>
                                <span>{high}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-neutral-100 dark:border-neutral-800/60 pt-4" id={`project-tags-${proj.id}`}>
                        {proj.tags.map((tag) => (
                          <span 
                            key={tag} 
                            onClick={() => setProjectFilter(tag)}
                            className={`text-xs px-2.5 py-1 rounded-lg border font-mono font-medium cursor-pointer hover:scale-105 transition-transform ${selectedTheme.tagClass}`}
                            id={`project-tag-badge-${proj.id}-${tag}`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                  {filteredProjects.length === 0 && (
                    <div className="text-center py-12 p-6 rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 text-neutral-400 text-sm" id="empty-projects-state">
                      해당 기술을 사용하는 프로젝트가 존재하지 않습니다. 다른 기술을 클릭해보세요.
                    </div>
                  )}
                </div>
              </section>
            )}

          </div>

          {/* Right Sidebar (In modern layout) or Secondary Column (In vertical layout, we can stack these) */}
          <div className="space-y-12" id="sidebar-area">
            
            {/* SKILLS SECTION */}
            {profile.skills && profile.skills.length > 0 && (
              <section className="space-y-4" id="section-skills">
                <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800/80 pb-2" id="skills-title-container">
                  <span className={`p-1.5 rounded-lg ${isBoldBrutalist ? 'text-[#0A0A0A] font-extrabold' : 'text-white'}`} style={{ backgroundColor: selectedTheme.accentColor }}>
                    <Award size={16} />
                  </span>
                  <h2 className={titleClass} id="skills-sec-title">Skills & Level</h2>
                </div>
                <div className="space-y-6" id="skill-categories">
                  {profile.skills.map((group) => (
                    <div key={group.id} className={`p-5 rounded-2xl ${selectedTheme.cardClass}`} id={`skill-group-${group.id}`}>
                      <h3 className={`text-sm font-bold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase mb-3.5 border-b border-neutral-100 dark:border-neutral-800 pb-1`} id={`skill-group-cat-${group.id}`}>
                        {group.category}
                      </h3>
                      <div className="space-y-3.5" id={`skill-group-list-${group.id}`}>
                        {group.skills.map((skill, skIdx) => (
                          <div key={skIdx} className="space-y-1" id={`skill-box-${group.id}-${skIdx}`}>
                            <div className="flex justify-between items-center text-sm" id={`skill-head-${group.id}-${skIdx}`}>
                              <span className="font-semibold">{skill.name}</span>
                              {renderSkillLevel(skill.level)}
                            </div>
                            {/* Visual Skill Gauge */}
                            <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-1.5 rounded-full overflow-hidden" id={`skill-gauge-bg-${group.id}-${skIdx}`}>
                              <div 
                                className="h-full rounded-full transition-all duration-1000"
                                style={{ 
                                  backgroundColor: selectedTheme.accentColor,
                                  width: `${(skill.level / 5) * 100}%`
                                }}
                                id={`skill-gauge-fill-${group.id}-${skIdx}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* EDUCATION SECTION */}
            {profile.education && profile.education.length > 0 && (
              <section className="space-y-4" id="section-education">
                <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800/80 pb-2" id="edu-title-container">
                  <span className={`p-1.5 rounded-lg ${isBoldBrutalist ? 'text-[#0A0A0A] font-extrabold' : 'text-white'}`} style={{ backgroundColor: selectedTheme.accentColor }}>
                    <GraduationCap size={16} />
                  </span>
                  <h2 className={titleClass} id="education-title">Education</h2>
                </div>
                <div className="space-y-4" id="education-list">
                  {profile.education.map((edu) => (
                    <div key={edu.id} className={`p-5 rounded-2xl ${selectedTheme.cardClass} relative overflow-hidden`} id={`edu-card-${edu.id}`}>
                      <div className="space-y-1.5" id={`edu-body-${edu.id}`}>
                        <div className="flex justify-between items-start gap-2" id={`edu-head-${edu.id}`}>
                          <h4 className={`text-sm font-bold tracking-tight ${selectedTheme.textPrimaryClass}`} id={`edu-school-${edu.id}`}>
                            {edu.school}
                          </h4>
                          <span className="text-[11px] font-mono font-medium py-0.5 px-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 opacity-80" id={`edu-period-${edu.id}`}>
                            {edu.period}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-xs" id={`edu-subhead-${edu.id}`}>
                          <p className="text-zinc-500 font-medium" id={`edu-major-${edu.id}`}>{edu.major}</p>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400" id={`edu-status-${edu.id}`}>
                            {edu.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-neutral-400 dark:text-neutral-600 space-y-1 pt-8 border-t border-neutral-200 dark:border-neutral-900" id="portfolio-footer">
          <p>© 2026 {profile.name || "Dohyun Kim"}. All rights reserved.</p>
          <p className="font-mono">Created with Passion using Portfolio Workspace</p>
        </footer>

      </div>
    </div>
  );
}
