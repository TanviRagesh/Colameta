import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Languages,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  GraduationCap,
  BrainCircuit,
  HelpCircle,
  FileText,
} from 'lucide-react';
import { LANGUAGES } from '../../data/curriculumData';
import { SubjectBadge } from '../../components/common/Badges';

export default function ChapterLearning({
  chapter,
  language,
  onLanguageChange,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onOpenAiTool,
  onOpenExamPrep,
}) {
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);
  const [completedTopics, setCompletedTopics] = useState({});

  useEffect(() => {
    setActiveTopicIdx(0);
  }, [chapter?.id]);

  if (!chapter) return null;

  const topic = chapter.topics[activeTopicIdx] || chapter.topics[0];
  const activeLangObj = LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];
  const isTopicDone = !!completedTopics[topic.id];

  return (
    <div className="space-y-5">
      {/* Top Notebook Header */}
      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-full border border-[#E3E5E8] text-[#444746] hover:bg-[#F1F3F4] shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#747775]">
                {chapter.classLevel} • Ch. {chapter.number}
              </span>
              <SubjectBadge subject={chapter.subject} />
            </div>
            <h1 className="font-editorial text-xl sm:text-2xl font-medium text-[#1F1F1F] mt-0.5">
              {chapter.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 bg-[#F8F9FA] border border-[#E3E5E8] rounded-full px-3.5 py-1.5">
            <Languages className="w-3.5 h-3.5 text-[#1A73E8]" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="bg-transparent text-xs font-medium text-[#1F1F1F] focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onToggleBookmark(chapter)}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border ${
              isBookmarked
                ? 'bg-[#E8F0FE] text-[#1967D2] border-[#D3E3FD]'
                : 'bg-white text-[#444746] border-[#E3E5E8] hover:bg-[#F8F9FA]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {isBookmarked ? 'Saved' : 'Save'}
          </button>

          <button
            onClick={() => onOpenAiTool('mindmap', chapter.id)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            Mind Map
          </button>
        </div>
      </div>

      {/* 3-Pane Chapter Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Topics & Studio Shortcuts */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-4 space-y-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#747775] px-1">
              Topics
            </h3>
            <div className="space-y-1">
              {chapter.topics.map((t, idx) => {
                const active = idx === activeTopicIdx;
                const done = !!completedTopics[t.id];
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTopicIdx(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-2xl text-xs font-medium flex items-center justify-between gap-2 transition-all ${
                      active
                        ? 'bg-[#D3E3FD]/60 text-[#041E49] font-semibold'
                        : 'text-[#444746] hover:bg-[#F8F9FA]'
                    }`}
                  >
                    <span>
                      {idx + 1}. {t.title}
                    </span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#137333] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-4 space-y-1.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#747775] px-1 mb-2">
              Chapter Studio
            </h3>
            <button
              onClick={() => onOpenAiTool('summary', chapter.id)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#1F1F1F] hover:bg-[#F8F9FA]"
            >
              <FileText className="w-3.5 h-3.5 text-[#1A73E8]" />
              Chapter Summary
            </button>
            <button
              onClick={() => onOpenAiTool('quiz', chapter.id)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#1F1F1F] hover:bg-[#F8F9FA]"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#137333]" />
              Practice Quiz ({chapter.quiz.length} Qs)
            </button>
            <button
              onClick={() => onOpenExamPrep(chapter.id)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#1F1F1F] hover:bg-[#F8F9FA]"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#B06000]" />
              Exam Prep & Formulas
            </button>
          </div>
        </aside>

        {/* Center/Right Reading Canvas */}
        <section className="lg:col-span-9 space-y-5">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F3F4] pb-4">
              <h2 className="font-editorial text-2xl font-medium text-[#1F1F1F]">{topic.title}</h2>
              <button
                onClick={() =>
                  setCompletedTopics((prev) => ({ ...prev, [topic.id]: !prev[topic.id] }))
                }
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border ${
                  isTopicDone
                    ? 'bg-[#E6F4EA] text-[#137333] border-[#1E8E3E]/20'
                    : 'bg-[#F8F9FA] text-[#444746] border-[#E3E5E8] hover:bg-[#F1F3F4]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isTopicDone ? 'Completed' : 'Mark complete'}
              </button>
            </div>

            {/* Simple Language Explanation */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#747775]">
                Core Concept
              </div>
              <p className="text-sm sm:text-[15px] text-[#1F1F1F] leading-relaxed">
                {topic.simpleExplanation}
              </p>
            </div>

            {/* Multilingual Intuition + Separate CBSE Exam Answer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FEF7E0]/60 border border-[#F9AB00]/25 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B06000]">
                    <Languages className="w-3.5 h-3.5" />
                    {activeLangObj.native} Intuition
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-[#B06000]">
                    {activeLangObj.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#1F1F1F] leading-relaxed">
                  {topic.multilingual[language] || topic.multilingual.english}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#E6F4EA]/60 border border-[#1E8E3E]/25 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#137333]">
                    <GraduationCap className="w-3.5 h-3.5" />
                    CBSE Exam-Ready English Answer
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-[#137333]">
                    Board Format
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#1F1F1F] leading-relaxed">
                  {topic.examAnswer}
                </p>
              </div>
            </div>

            {/* Definitions & Practical Examples */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#747775] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Key Definitions
                </h3>
                {topic.definitions.map((d) => (
                  <div key={d.term} className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
                    <div className="text-xs font-semibold text-[#1F1F1F]">{d.term}</div>
                    <p className="text-xs text-[#444746] mt-1 leading-relaxed">{d.definition}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#747775] flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Everyday & NCERT Examples
                </h3>
                {topic.examples.map((ex) => (
                  <div key={ex.title} className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
                    <div className="text-xs font-semibold text-[#1F1F1F]">{ex.title}</div>
                    <p className="text-xs text-[#444746] mt-1 leading-relaxed">{ex.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
