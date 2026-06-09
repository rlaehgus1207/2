/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Download, Layout, LayoutPanelLeft, FileText, 
  Settings, Check, Eye, Code, Printer, RefreshCw, Smartphone, Laptop
} from 'lucide-react';
import { initialProfile, themes } from './data';
import { Profile, ThemeConfig } from './types';
import PortfolioEditor from './components/PortfolioEditor';
import PortfolioPreview from './components/PortfolioPreview';

export default function App() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [selectedTheme, setSelectedTheme] = useState<ThemeConfig>(themes[0]);
  const [layoutMode, setLayoutMode] = useState<'standard' | 'modern' | 'clean'>('modern');
  const [viewMode, setViewMode] = useState<'workspace' | 'preview' | 'editor'>('workspace');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle');
  const [exportModal, setExportModal] = useState<boolean>(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('dohyun_portfolio_data');
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved portfolio data", e);
      }
    }

    const savedThemeId = localStorage.getItem('dohyun_portfolio_theme');
    if (savedThemeId) {
      const match = themes.find(t => t.id === savedThemeId);
      if (match) setSelectedTheme(match);
    }

    const savedLayout = localStorage.getItem('dohyun_portfolio_layout');
    if (savedLayout) {
      if (savedLayout === 'standard' || savedLayout === 'modern' || savedLayout === 'clean') {
        setLayoutMode(savedLayout as any);
      }
    }
  }, []);

  // Auto-save on profile change with some visual feedback
  const handleProfileChange = (updated: Profile) => {
    setProfile(updated);
    setSaveStatus('saving');
    localStorage.setItem('dohyun_portfolio_data', JSON.stringify(updated));
    
    // Simple debounced-like feedback
    const timer = setTimeout(() => {
      setSaveStatus('saved');
    }, 600);
    return () => clearTimeout(timer);
  };

  const handleResetProfile = () => {
    if (window.confirm("정말로 최초 기본 데이터로 초기화하시겠습니까? (작성 중인 내용은 삭제됩니다)")) {
      setProfile(initialProfile);
      setSelectedTheme(themes[0]);
      setLayoutMode('modern');
      localStorage.removeItem('dohyun_portfolio_data');
      localStorage.setItem('dohyun_portfolio_theme', themes[0].id);
      localStorage.setItem('dohyun_portfolio_layout', 'modern');
      setSaveStatus('saved');
    }
  };

  const handleThemeChange = (theme: ThemeConfig) => {
    setSelectedTheme(theme);
    localStorage.setItem('dohyun_portfolio_theme', theme.id);
  };

  const handleLayoutChange = (mode: 'standard' | 'modern' | 'clean') => {
    setLayoutMode(mode);
    localStorage.setItem('dohyun_portfolio_layout', mode);
  };

  // Trigger print view formatted perfectly
  const handlePrint = () => {
    window.print();
  };

  // Export JSON configuration file
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(profile, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${profile.name || "portfolio"}_profile.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setExportModal(true);
    setTimeout(() => setExportModal(false), 2500);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans flex flex-col print:bg-white" id="main-app-wrapper">
      
      {/* ================= APP TOP BAR ================= */}
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-3.5 px-6 sticky top-0 z-50 shadow-xs print:hidden" id="app-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="header-inner">
          
          {/* Logo & Info */}
          <div className="flex items-center gap-3" id="header-logo">
            <div className="w-10 h-10 rounded-2xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center shadow-md hover:scale-105 transition-transform" id="logo-block">
              <FileText size={20} />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                자기소개 및 포트폴리오 스튜디오
                <span className="text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Interactive
                </span>
              </h1>
              <p className="text-xs text-zinc-400 font-mono">Real-time developer portfolio builder for {profile.name}</p>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3" id="action-panel">
            
            {/* View Mode Switcher */}
            <div className="bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl flex items-center gap-0.5 text-xs" id="view-modes">
              <button 
                onClick={() => setViewMode('workspace')}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'workspace' 
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
                id="btn-view-workspace"
              >
                <LayoutPanelLeft size={13} />
                <span className="hidden sm:inline">스플릿 편집</span>
              </button>
              <button 
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'preview' 
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
                id="btn-view-preview"
              >
                <Eye size={13} />
                <span>미리보기만</span>
              </button>
              <button 
                onClick={() => setViewMode('editor')}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'editor' 
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
                id="btn-view-editor"
              >
                <Code size={13} />
                <span className="hidden sm:inline">에디터만</span>
              </button>
            </div>

            {/* Utility buttons */}
            <div className="flex items-center gap-1.5" id="util-buttons">
              <button 
                onClick={handlePrint}
                className="p-2 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
                title="이 포트폴리오 인쇄 / PDF 출력"
                id="btn-print"
              >
                <Printer size={16} />
              </button>
              <button 
                onClick={handleExportJSON}
                className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-semibold text-xs rounded-xl hover:bg-opacity-90 active:scale-95 transition-all cursor-pointer"
                id="btn-export-json"
              >
                <Download size={13} />
                <span>JSON 내보내기</span>
              </button>
            </div>

            {/* Auto save indicator */}
            <div className="text-xs font-mono ml-1 hidden lg:block" id="save-indicator">
              {saveStatus === 'saving' && <span className="text-amber-500 flex items-center gap-1">● 임시 저장 중...</span>}
              {saveStatus === 'saved' && <span className="text-emerald-500 flex items-center gap-1">✓ 브라우저에 임시 저장됨</span>}
              {saveStatus === 'idle' && <span className="text-zinc-400">● 상시 로컬 보존됨</span>}
            </div>

          </div>
        </div>
      </header>

      {/* ================= MULTI-PRESETS DOCK (Theme and layouts) ================= */}
      <section className="bg-zinc-100/50 dark:bg-zinc-950/40 border-b border-zinc-200/60 dark:border-zinc-900 py-3 px-6 print:hidden" id="presets-dock">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="presets-inner">
          
          {/* Theme Selector */}
          <div className="flex flex-wrap items-center gap-3 text-xs" id="preset-theme-selector">
            <span className="font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1"><Settings size={13} /> 비주얼 테마:</span>
            <div className="flex flex-wrap gap-1.5" id="presets-theme-buttons">
              {themes.map((theme) => {
                const isSelected = selectedTheme.id === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeChange(theme)}
                    className={`px-3 py-1.5 rounded-xl font-medium flex items-center gap-2 border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900 dark:border-white' 
                        : 'bg-white text-zinc-700 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 hover:border-zinc-350'
                    }`}
                    id={`preset-theme-btn-${theme.id}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: theme.accentColor }} />
                    <span>{theme.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layout Presets */}
          <div className="flex items-center gap-3 text-xs" id="preset-layout-selector">
            <span className="font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1"><Layout size={13} /> 레이아웃 형식:</span>
            <div className="flex bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-0.5 rounded-xl font-medium" id="presets-layout-tabs">
              {(
                [
                  { id: 'modern', name: '현대식 사이드바 분할' },
                  { id: 'standard', name: '표준 시간표 적층식' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => handleLayoutChange(mode.id)}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    layoutMode === mode.id 
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-bold' 
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
                  }`}
                  id={`preset-layout-btn-${mode.id}`}
                >
                  {mode.name}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Export Alert Modal */}
      {exportModal && (
        <div className="fixed bottom-6 right-6 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 p-4 rounded-2xl shadow-xl z-50 flex items-center gap-3 border border-zinc-800/20 max-w-sm animate-fade-in" id="export-msg-modal">
          <div className="p-1 rounded-full bg-emerald-500 text-white" id="export-success-icon"><Check size={18} /></div>
          <div>
            <p className="text-xs font-bold font-sans">JSON 파일 생성 완료!</p>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500">포트폴리오의 구조화 데이터가 기기에 정상 저장되었습니다.</p>
          </div>
        </div>
      )}

      {/* ================= WORKSPACE PANES ================= */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden h-[calc(100vh-140px)] print:h-auto print:p-0 print:m-0" id="workspace-grid">
        
        {/* Editor Side Pane */}
        {(viewMode === 'workspace' || viewMode === 'editor') && (
          <div className={`${viewMode === 'workspace' ? 'lg:col-span-5 xl:col-span-4' : 'lg:col-span-12'} h-full flex flex-col overflow-hidden print:hidden`} id="editor-wrapper">
            <PortfolioEditor 
              profile={profile} 
              onChange={handleProfileChange} 
              onReset={handleResetProfile}
            />
          </div>
        )}

        {/* Live Preview Side Pane */}
        {(viewMode === 'workspace' || viewMode === 'preview') && (
          <div 
            className={`${viewMode === 'workspace' ? 'lg:col-span-7 xl:col-span-8' : 'lg:col-span-12'} h-full overflow-y-auto px-2 pb-12 rounded-3xl scrollbar-none print:p-0 print:h-auto print:overflow-visible`}
            style={{ 
              backgroundColor: selectedTheme.id === 'bold-typography' 
                ? '#0A0A0A' 
                : selectedTheme.bgClass.includes('bg-[#fcfbf9]') 
                  ? '#fcfbf9' 
                  : undefined,
              color: selectedTheme.textPrimaryClass.includes('text-emerald-950') ? '#022c22' : undefined
            }}
            id="preview-wrapper"
          >
            {/* Theme Canvas Cover page */}
            <div className={`p-4 md:p-8 rounded-3xl ${selectedTheme.bgClass} shadow-xs min-h-full print:shadow-none print:p-0`} id="styled-preview-canvas">
              {/* Virtual Mock Frame Indicator */}
              <div className="flex justify-between items-center text-xs text-zinc-400 dark:text-zinc-500 font-mono mb-4 border-b border-zinc-200/50 dark:border-zinc-800/40 pb-2 print:hidden" id="preview-virtual-top">
                <span className="flex items-center gap-1.5 font-bold"><Laptop size={12} /> 실시간 포트폴리오 라이브 도화지</span>
                <span className="text-[10px] bg-zinc-200/60 dark:bg-zinc-800/60 px-2 py-0.5 rounded">
                  {selectedTheme.name.split(' ')[0]} / {layoutMode === 'modern' ? '분할형' : '적층형'}
                </span>
              </div>

              <PortfolioPreview 
                profile={profile}
                selectedTheme={selectedTheme}
                layoutMode={layoutMode}
              />
            </div>
          </div>
        )}

      </main>

    </div>
  );
}

