import React, { useState } from 'react';
import { BookOpen, BrainCircuit, HelpCircle, Search } from 'lucide-react';
import { StatusBadge, SubjectBadge } from '../../components/common/Badges';

export default function ChapterList({
  chapters,
  classLevel,
  onClassChange,
  selectedSubject,
  onSubjectChange,
  searchQuery,
  onOpenChapter,
  onOpenAiTool,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = chapters.filter((c) => {
    if (c.classLevel !== classLevel) return false;
    if (selectedSubject !== 'All' && c.subject !== selectedSubject) return false;
    if (statusFilter !== 'All' && c.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        String(c.number).includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs text-[#747775]">
            {classLevel} • {selectedSubject}
          </span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            NCERT Chapters
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-white border border-[#E3E5E8] rounded-full p-1">
          {['Class 9', 'Class 10'].map((cls) => (
            <button
              key={cls}
              onClick={() => onClassChange(cls)}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all ${
                classLevel === cls ? 'bg-[#1F1F1F] text-white' : 'text-[#444746]'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="bg-white rounded-2xl border border-[#E3E5E8] p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Mathematics', 'Science'].map((subj) => (
            <button
              key={subj}
              onClick={() => onSubjectChange(subj)}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                selectedSubject === subj
                  ? 'bg-[#D3E3FD] text-[#041E49]'
                  : 'bg-[#F8F9FA] text-[#444746] hover:bg-[#F1F3F4]'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['All', 'In Progress', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                statusFilter === st
                  ? 'bg-[#1F1F1F] text-white'
                  : 'bg-[#F8F9FA] text-[#444746] hover:bg-[#F1F3F4]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-12 text-center space-y-2">
          <Search className="w-7 h-7 text-[#747775] mx-auto" />
          <h3 className="font-medium text-[#1F1F1F]">No chapters match your filters</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((chap) => (
            <div
              key={chap.id}
              className="bg-white rounded-3xl border border-[#E3E5E8] p-6 hover:border-[#C4C7C5] transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#747775]">Ch. {chap.number}</span>
                    <SubjectBadge subject={chap.subject} />
                  </div>
                  <StatusBadge status={chap.status} />
                </div>

                <div>
                  <h3 className="font-editorial text-xl font-medium text-[#1F1F1F]">{chap.title}</h3>
                  <p className="text-xs text-[#444746] mt-1.5 leading-relaxed">
                    {chap.description}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-[#747775]">
                    <span>{chap.topics.length} Topics</span>
                    <span>{chap.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#F1F3F4] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1A73E8] rounded-full"
                      style={{ width: `${chap.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F1F3F4]">
                <button
                  onClick={() => onOpenChapter(chap.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Open Notes
                </button>
                <button
                  onClick={() => onOpenAiTool('mindmap', chap.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E3E5E8] hover:bg-[#F8F9FA] text-xs font-medium text-[#1F1F1F]"
                >
                  <BrainCircuit className="w-3.5 h-3.5 text-[#1A73E8]" />
                  Map
                </button>
                <button
                  onClick={() => onOpenAiTool('quiz', chap.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E3E5E8] hover:bg-[#F8F9FA] text-xs font-medium text-[#1F1F1F]"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#137333]" />
                  Quiz
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
