import React, { useState } from 'react';
import {
  BookOpen,
  Lightbulb,
  CheckCircle2,
  ChevronDown,
  Calculator,
  Sparkles,
} from 'lucide-react';

export default function ExamPrepPage({ chapters, selectedChapterId, onChapterChange }) {
  const chapter = chapters.find((c) => c.id === selectedChapterId) || chapters[0];
  const [openQ, setOpenQ] = useState(0);

  if (!chapter) return null;
  const prep = chapter.examPrep;

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#747775]">CBSE Board Preparation</span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            {chapter.title} — Exam Kit
          </h1>
        </div>

        <select
          value={chapter.id}
          onChange={(e) => {
            onChapterChange(e.target.value);
            setOpenQ(0);
          }}
          className="px-4 py-2 rounded-full bg-white border border-[#E3E5E8] text-xs font-medium text-[#1F1F1F] focus:outline-none"
        >
          {chapters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.classLevel} {c.subject} — Ch. {c.number}: {c.title}
            </option>
          ))}
        </select>
      </div>

      {/* Important Questions */}
      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
        <h2 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#1A73E8]" />
          Important CBSE Questions
        </h2>
        <div className="space-y-2.5">
          {prep.importantQuestions.map((item, idx) => {
            const isOpen = openQ === idx;
            return (
              <div key={item.q} className="rounded-2xl border border-[#E3E5E8] overflow-hidden">
                <button
                  onClick={() => setOpenQ(isOpen ? -1 : idx)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-[#1F1F1F] bg-[#F8F9FA]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#747775] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 py-3.5 bg-white text-xs sm:text-sm text-[#444746] whitespace-pre-line leading-relaxed border-t border-[#E3E5E8]">
                    <span className="font-semibold text-[#137333]">Model Answer: </span>
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Formula Sheet & Key Definitions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
          <h2 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#007B83]" />
            Formula & Equation Sheet
          </h2>
          {prep.formulas.map((f) => (
            <div key={f.name} className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
              <div className="text-xs font-medium text-[#007B83]">{f.name}</div>
              <div className="text-sm font-semibold text-[#1F1F1F] mt-1 font-mono">{f.formula}</div>
              <div className="text-[11px] text-[#747775] mt-1">{f.usage}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
          <h2 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#1A73E8]" />
            Key Definitions
          </h2>
          {prep.keyDefinitions.map((d) => (
            <div key={d.term} className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
              <div className="text-xs font-semibold text-[#1F1F1F]">{d.term}</div>
              <p className="text-xs text-[#444746] mt-1 leading-relaxed">{d.def}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mnemonics & Answer Writing Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
          <h2 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#B06000]" />
            Mnemonics & Memory Tricks
          </h2>
          {prep.mnemonics.map((m) => (
            <div key={m.title} className="p-4 rounded-2xl bg-[#FEF7E0]/60 border border-[#F9AB00]/25">
              <div className="text-xs font-semibold text-[#B06000]">{m.title}</div>
              <div className="text-sm font-semibold text-[#1F1F1F] mt-1">"{m.trick}"</div>
              <div className="text-xs text-[#444746] mt-1">{m.meaning}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
          <h2 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#137333]" />
            Answer-Writing Tips
          </h2>
          <ul className="space-y-2.5">
            {prep.writingTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#444746]">
                <CheckCircle2 className="w-4 h-4 text-[#137333] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
