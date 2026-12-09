import React, { useState } from 'react';
import { Save, CheckCircle2, Printer } from 'lucide-react';
import { QUESTION_BANK } from '../../data/teacherData';

export default function QuestionPaperGen({ onSaveResource, onNavigate }) {
  const [classLevel, setClassLevel] = useState('Class 10');
  const [subject, setSubject] = useState('Science');
  const [difficulty, setDifficulty] = useState('All');
  const [selectedTypes, setSelectedTypes] = useState(['MCQ', 'Short Answer', 'Long Answer']);
  const [paperTitle, setPaperTitle] = useState('CBSE Periodic Assessment — Unit Test');
  const [savedMsg, setSavedMsg] = useState('');

  const toggleType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const generatedQuestions = QUESTION_BANK.filter((q) => {
    if (q.classLevel !== classLevel) return false;
    if (q.subject !== subject) return false;
    if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
    if (!selectedTypes.includes(q.type)) return false;
    return true;
  });

  const totalMarks = generatedQuestions.reduce((acc, q) => acc + q.marks, 0);

  const handleSavePaper = () => {
    if (generatedQuestions.length === 0) return;
    onSaveResource({
      id: `res-${Date.now()}`,
      type: 'Question Paper',
      title: `${paperTitle} (${classLevel} ${subject} • ${totalMarks} Marks)`,
      classLevel,
      subject,
      chapter: `${generatedQuestions.length} Selected Questions`,
      status: 'Published',
      updatedAt: 'Just now',
      nodesCount: generatedQuestions.length,
      summary: `Difficulty: ${difficulty} | Types: ${selectedTypes.join(', ')}`,
    });
    setSavedMsg('Question Paper saved to Teaching Resources!');
    setTimeout(() => setSavedMsg(''), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div>
        <span className="text-xs text-[#747775]">Educator Studio</span>
        <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
          Question Paper Builder
        </h1>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-2xl bg-[#E6F4EA] text-[#137333] text-xs font-medium flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {savedMsg}
          </span>
          <button onClick={() => onNavigate('resources')} className="underline font-semibold">
            View in Resources →
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E3E5E8] p-5 space-y-4 h-fit">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#747775]">
            Configuration
          </h2>

          <div>
            <label className="block text-xs font-medium text-[#444746] mb-1">Title</label>
            <input
              value={paperTitle}
              onChange={(e) => setPaperTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E3E5E8] bg-[#F8F9FA] text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {['Class 9', 'Class 10'].map((cls) => (
              <button
                key={cls}
                onClick={() => setClassLevel(cls)}
                className={`py-2 rounded-xl text-xs font-medium border ${
                  classLevel === cls
                    ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                    : 'bg-[#F8F9FA] text-[#444746] border-[#E3E5E8]'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {['Science', 'Mathematics'].map((subj) => (
              <button
                key={subj}
                onClick={() => setSubject(subj)}
                className={`py-2 rounded-xl text-xs font-medium border ${
                  subject === subj
                    ? 'bg-[#1F1F1F] text-white border-[#1F1F1F]'
                    : 'bg-[#F8F9FA] text-[#444746] border-[#E3E5E8]'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#444746] mb-1.5">Difficulty</label>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficulty(diff)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    difficulty === diff
                      ? 'bg-[#D3E3FD] text-[#041E49]'
                      : 'bg-[#F8F9FA] text-[#444746]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#444746] mb-1.5">
              Question Types
            </label>
            <div className="space-y-1.5">
              {['MCQ', 'Short Answer', 'Long Answer'].map((type) => (
                <label key={type} className="flex items-center gap-2 text-xs text-[#1F1F1F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => toggleType(type)}
                    className="rounded accent-[#1F1F1F]"
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            disabled={generatedQuestions.length === 0}
            onClick={handleSavePaper}
            className="w-full py-2.5 px-4 rounded-full bg-[#1F1F1F] hover:bg-[#333333] disabled:opacity-40 text-white text-xs font-medium flex items-center justify-center gap-2"
          >
            <Save className="w-3.5 h-3.5" />
            Save Question Paper
          </button>
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 space-y-5">
          <div className="border-b border-[#F1F3F4] pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-xl font-medium text-[#1F1F1F]">{paperTitle}</h2>
              <p className="text-xs text-[#747775]">
                CBSE • {classLevel} • {subject} • Max Marks: {totalMarks}
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#E3E5E8] text-xs font-medium text-[#444746] hover:bg-[#F8F9FA]"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>

          {generatedQuestions.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#747775]">
              No questions match this filter combination.
            </div>
          ) : (
            <div className="space-y-3">
              {generatedQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
                    <span className="text-[#1A73E8]">
                      Q{idx + 1}. {q.type} • {q.difficulty} — {q.chapter}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E3E5E8] text-[#1F1F1F]">
                      {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                    </span>
                  </div>
                  <p className="text-sm text-[#1F1F1F]">{q.question}</p>
                  {q.options && (
                    <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-[#444746]">
                      {q.options.map((opt, i) => (
                        <div key={opt}>
                          ({String.fromCharCode(97 + i)}) {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
