import React from 'react';
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  HelpCircle,
  Layers,
  BarChart3,
  FileText,
  GraduationCap,
  Bookmark,
  Check,
} from 'lucide-react';
import { StatusBadge } from '../../components/common/Badges';

export default function StudentDashboard({
  student,
  classLevel,
  onClassChange,
  selectedSubject,
  onSubjectChange,
  chapters,
  onOpenChapter,
  onNavigate,
  onOpenAiTool,
}) {
  const classChapters = chapters.filter((c) => c.classLevel === classLevel);
  const filteredChapters =
    selectedSubject === 'All'
      ? classChapters
      : classChapters.filter((c) => c.subject === selectedSubject);

  const heroChapter = filteredChapters[0] || classChapters[0] || chapters[0];
  const avgProgress = classChapters.length
    ? Math.round(classChapters.reduce((acc, c) => acc + c.progress, 0) / classChapters.length)
    : 0;

  const studioTiles = [
    { id: 'summary', label: 'Summary', desc: 'Key takeaways', icon: FileText, bg: 'bg-[#E8F0FE] text-[#1967D2]' },
    { id: 'mindmap', label: 'Mind Map', desc: 'Visual tree', icon: BrainCircuit, bg: 'bg-[#E4F7FB] text-[#007B83]' },
    { id: 'quiz', label: 'Quiz', desc: 'MCQ practice', icon: HelpCircle, bg: 'bg-[#E6F4EA] text-[#137333]' },
    { id: 'flashcards', label: 'Flashcards', desc: 'Flip & revise', icon: Layers, bg: 'bg-[#FEF7E0] text-[#B06000]' },
    { id: 'analysis', label: 'Analysis', desc: 'Strengths', icon: BarChart3, bg: 'bg-[#F3E8FD] text-[#7627BB]' },
    { id: 'exam-prep', label: 'Exam Prep', desc: 'Formulas & tips', icon: GraduationCap, bg: 'bg-[#FCE8E6] text-[#C5221F]', isPage: true },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* LEFT PANE: Sources (Chapters & Filters) — 3 cols */}
      <aside className="lg:col-span-3 bg-white rounded-3xl border border-[#E3E5E8] p-4 space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#747775]">
            Sources
          </h2>
          <span className="text-[11px] font-medium text-[#1A73E8]">{classLevel}</span>
        </div>

        {/* Class & Subject Filters */}
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-1 bg-[#F8F9FA] p-1 rounded-xl border border-[#E3E5E8]">
            {['Class 9', 'Class 10'].map((cls) => (
              <button
                key={cls}
                onClick={() => onClassChange(cls)}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  classLevel === cls
                    ? 'bg-white text-[#1F1F1F] shadow-sm'
                    : 'text-[#5F6368] hover:text-[#1F1F1F]'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['All', 'Mathematics', 'Science'].map((subj) => (
              <button
                key={subj}
                onClick={() => onSubjectChange(subj)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                  selectedSubject === subj
                    ? 'bg-[#1F1F1F] text-white'
                    : 'bg-[#F1F3F4] text-[#444746] hover:bg-[#E8EAED]'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* Chapter Source List */}
        <div className="space-y-1.5 pt-1">
          {filteredChapters.map((chap, idx) => {
            const isTop = idx === 0;
            return (
              <button
                key={chap.id}
                onClick={() => onOpenChapter(chap.id)}
                className={`w-full text-left p-3 rounded-2xl border transition-all group ${
                  isTop
                    ? 'bg-[#E8F0FE]/60 border-[#D3E3FD]'
                    : 'bg-white border-transparent hover:bg-[#F8F9FA] hover:border-[#E3E5E8]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[#747775]">
                      Ch. {chap.number} • {chap.subject}
                    </div>
                    <div className="text-xs font-semibold text-[#1F1F1F] group-hover:text-[#1A73E8] truncate mt-0.5">
                      {chap.title}
                    </div>
                  </div>
                  {chap.status === 'Completed' && (
                    <Check className="w-3.5 h-3.5 text-[#137333] shrink-0 mt-1" />
                  )}
                </div>
                <div className="mt-2 w-full h-1 bg-[#E8EAED] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1A73E8] rounded-full"
                    style={{ width: `${chap.progress}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onNavigate('chapters')}
          className="w-full py-2 rounded-xl border border-[#E3E5E8] text-xs font-medium text-[#444746] hover:bg-[#F8F9FA] transition-colors"
        >
          Browse all chapters →
        </button>
      </aside>

      {/* CENTER PANE: Notebook Guide — 6 cols */}
      <section className="lg:col-span-6 space-y-5">
        {/* Welcome Editorial Header */}
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-medium text-[#747775]">
                {student.school} • {classLevel}
              </span>
              <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F] mt-0.5">
                Welcome back, {student.name.split(' ')[0]}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#E6F4EA] text-[#137333] text-xs font-medium">
                {avgProgress}% {classLevel} Mastery
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FEF7E0] text-[#B06000] text-xs font-medium">
                {student.streakDays}d streak
              </span>
            </div>
          </div>

          {/* Active Chapter Guide Card */}
          {heroChapter && (
            <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8] space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A73E8]">
                    Notebook Guide • Up Next
                  </span>
                  <h2 className="font-editorial text-xl font-medium text-[#1F1F1F] mt-0.5">
                    {heroChapter.title}
                  </h2>
                  <p className="text-xs text-[#444746] mt-0.5">
                    {heroChapter.subject} • Chapter {heroChapter.number} • {heroChapter.weightage}
                  </p>
                </div>
                <StatusBadge status={heroChapter.status} />
              </div>

              <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
                {heroChapter.description}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  onClick={() => onOpenChapter(heroChapter.id)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Open Chapter Notes
                </button>
                <button
                  onClick={() => onOpenAiTool('mindmap', heroChapter.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E3E5E8] hover:bg-[#F1F3F4] text-xs font-medium text-[#1F1F1F]"
                >
                  <BrainCircuit className="w-3.5 h-3.5 text-[#1A73E8]" />
                  View Mind Map
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Recently Studied List */}
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#1F1F1F]">Recently Studied</h3>
            <button
              onClick={() => onNavigate('chapters')}
              className="text-xs font-medium text-[#1A73E8] hover:underline"
            >
              All chapters
            </button>
          </div>
          <div className="divide-y divide-[#F1F3F4]">
            {filteredChapters.map((chap) => (
              <button
                key={chap.id}
                onClick={() => onOpenChapter(chap.id)}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8F9FA] px-2 -mx-2 rounded-xl transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#1F1F1F] truncate">{chap.title}</div>
                  <div className="text-[11px] text-[#747775]">
                    {chap.subject} • Ch. {chap.number} • {chap.lastStudied}
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs font-medium text-[#444746]">{chap.progress}%</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#747775]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RIGHT PANE: Studio Tools — 3 cols */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-4 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#747775]">
              Studio
            </h2>
            <span className="text-[11px] text-[#747775]">Interactive</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {studioTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <button
                  key={tile.id}
                  onClick={() =>
                    tile.isPage
                      ? onNavigate('exam-prep')
                      : onOpenAiTool(tile.id, heroChapter?.id)
                  }
                  className="p-3 rounded-2xl border border-[#E3E5E8] bg-[#F8F9FA] hover:bg-white hover:border-[#C4C7C5] transition-all text-left space-y-2 group"
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${tile.bg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#1F1F1F] group-hover:text-[#1A73E8]">
                      {tile.label}
                    </div>
                    <div className="text-[10px] text-[#747775]">{tile.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Saved Notes Quick Card */}
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-4 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-[#1F1F1F] flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-[#1A73E8]" />
              Saved Notes
            </span>
            <button
              onClick={() => onNavigate('bookmarks')}
              className="text-[11px] font-medium text-[#1A73E8] hover:underline"
            >
              Open
            </button>
          </div>
          <p className="text-xs text-[#444746] px-1 leading-relaxed">
            Access your bookmarked mind maps and multilingual concept notes anytime.
          </p>
        </div>
      </aside>
    </div>
  );
}
