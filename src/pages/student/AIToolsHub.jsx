import React, { useState, useEffect } from 'react';
import {
  FileText,
  HelpCircle,
  BrainCircuit,
  Layers,
  BarChart3,
  CheckCircle2,
  XCircle,
  Lightbulb,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import MindMapCanvas from '../../components/common/MindMapCanvas';
import { WeeklyStudyChart, MasteryRing } from '../../components/common/PerformanceCharts';

const TOOL_TABS = [
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'mindmap', label: 'Mind Map', icon: BrainCircuit },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'analysis', label: 'Analysis', icon: BarChart3 },
];

export default function AIToolsHub({
  chapters,
  activeTool,
  onToolChange,
  selectedChapterId,
  onChapterChange,
  analysisData,
}) {
  const chapter = chapters.find((c) => c.id === selectedChapterId) || chapters[0];

  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setQIndex(0);
    setAnswers({});
    setCardIndex(0);
    setIsFlipped(false);
  }, [chapter?.id]);

  const quizList = chapter?.quiz || [];
  const currentQ = quizList[qIndex];
  const selectedOpt = currentQ ? answers[currentQ.id] : undefined;
  const answeredCount = Object.keys(answers).length;
  const correctCount = quizList.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const flashcards = chapter?.flashcards || [];
  const currentCard = flashcards[cardIndex];

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#747775]">Interactive Studio</span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            {TOOL_TABS.find((t) => t.id === activeTool)?.label || 'Studio'}
          </h1>
        </div>

        {activeTool !== 'analysis' && (
          <select
            value={chapter.id}
            onChange={(e) => onChapterChange(e.target.value)}
            className="px-4 py-2 rounded-full bg-white border border-[#E3E5E8] text-xs font-medium text-[#1F1F1F] focus:outline-none focus:border-[#1A73E8]"
          >
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.classLevel} {c.subject} — Ch. {c.number}: {c.title}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Studio Pill Tabs */}
      <div className="bg-white rounded-full border border-[#E3E5E8] p-1 inline-flex flex-wrap gap-1">
        {TOOL_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onToolChange(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                active
                  ? 'bg-[#1F1F1F] text-white'
                  : 'text-[#444746] hover:bg-[#F1F3F4] hover:text-[#1F1F1F]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. CHAPTER SUMMARY */}
      {activeTool === 'summary' && chapter && (
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#F1F3F4] pb-4">
            <span className="text-xs font-medium text-[#1A73E8]">
              {chapter.classLevel} • {chapter.subject} • Ch. {chapter.number}
            </span>
            <h2 className="font-editorial text-2xl font-medium text-[#1F1F1F] mt-0.5">
              {chapter.title}
            </h2>
            <p className="text-sm text-[#444746] mt-2 leading-relaxed">{chapter.summary.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#137333] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Key NCERT Takeaways
              </h3>
              <ul className="space-y-2">
                {chapter.summary.keyTakeaways.map((point) => (
                  <li key={point} className="text-xs sm:text-sm text-[#1F1F1F] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A73E8] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#FEF7E0]/50 border border-[#F9AB00]/25 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B06000] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                Common Exam Mistakes
              </h3>
              <ul className="space-y-2">
                {chapter.summary.commonMistakes.map((m) => (
                  <li key={m} className="text-xs sm:text-sm text-[#1F1F1F] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F9AB00] mt-1.5 shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 2. QUIZ GENERATOR */}
      {activeTool === 'quiz' && currentQ && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between text-xs text-[#747775]">
              <span>Multiple Choice • {currentQ.marks} Mark</span>
              <span>
                Question {qIndex + 1} of {quizList.length}
              </span>
            </div>

            <h3 className="font-editorial text-xl font-medium text-[#1F1F1F] leading-snug">
              {currentQ.question}
            </h3>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const letters = ['A', 'B', 'C', 'D'];
                const isSelected = selectedOpt === idx;
                const isCorrect = idx === currentQ.correctIndex;
                const showResult = selectedOpt !== undefined;

                let optClass =
                  'border-[#E3E5E8] bg-white hover:bg-[#F8F9FA] text-[#1F1F1F]';
                if (showResult) {
                  if (isCorrect) optClass = 'border-[#1E8E3E] bg-[#E6F4EA] text-[#137333]';
                  else if (isSelected) optClass = 'border-[#D93025] bg-[#FCE8E6] text-[#C5221F]';
                  else optClass = 'border-[#E3E5E8] bg-[#F8F9FA] text-[#747775]';
                }

                return (
                  <button
                    key={opt}
                    disabled={showResult}
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                    className={`w-full p-3.5 rounded-2xl border text-left text-sm font-medium flex items-center justify-between gap-3 transition-all ${optClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#F1F3F4] text-[#1F1F1F] text-xs font-semibold flex items-center justify-center shrink-0">
                        {letters[idx]}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {showResult && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== undefined && (
              <div className="p-4 rounded-2xl bg-[#E8F0FE]/60 border border-[#D3E3FD] flex items-start gap-3">
                <Lightbulb className="w-4 h-4 text-[#1967D2] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#1F1F1F]">
                  <span className="font-semibold">
                    {selectedOpt === currentQ.correctIndex ? 'Correct — ' : 'Note: '}
                  </span>
                  {currentQ.explanation}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#F1F3F4]">
              <button
                disabled={qIndex === 0}
                onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-full border border-[#E3E5E8] text-xs font-medium text-[#444746] disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={qIndex >= quizList.length - 1}
                onClick={() => setQIndex((i) => Math.min(quizList.length - 1, i + 1))}
                className="px-5 py-2 rounded-full bg-[#1F1F1F] text-white text-xs font-medium disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E3E5E8] p-5 space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#747775]">
                Session
              </h3>
              <button
                onClick={() => {
                  setAnswers({});
                  setQIndex(0);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
                <div className="text-[11px] text-[#747775]">Score</div>
                <div className="text-xl font-semibold text-[#1F1F1F] mt-0.5">
                  {correctCount} / {quizList.length}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
                <div className="text-[11px] text-[#747775]">Accuracy</div>
                <div className="text-xl font-semibold text-[#137333] mt-0.5">{accuracyPct}%</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {quizList.map((q, idx) => {
                const ans = answers[q.id];
                let style = 'bg-[#F8F9FA] text-[#444746] border-[#E3E5E8]';
                if (ans !== undefined) {
                  style =
                    ans === q.correctIndex
                      ? 'bg-[#137333] text-white border-[#137333]'
                      : 'bg-[#C5221F] text-white border-[#C5221F]';
                } else if (idx === qIndex) {
                  style = 'bg-[#1F1F1F] text-white border-[#1F1F1F]';
                }
                return (
                  <button
                    key={q.id}
                    onClick={() => setQIndex(idx)}
                    className={`w-8 h-8 rounded-full text-xs font-medium border ${style}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. MIND MAPS */}
      {activeTool === 'mindmap' && chapter && <MindMapCanvas mindMap={chapter.mindMap} />}

      {/* 4. FLASHCARDS */}
      {activeTool === 'flashcards' && currentCard && (
        <div className="max-w-xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-[#747775]">
            <span>
              Card {cardIndex + 1} of {flashcards.length} • {currentCard.tag}
            </span>
            <span>Click card to flip</span>
          </div>

          <div
            onClick={() => setIsFlipped((f) => !f)}
            className="perspective-1000 cursor-pointer h-72"
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-[#E3E5E8] p-8 flex flex-col items-center justify-center text-center space-y-3">
                <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#F1F3F4] text-[#444746]">
                  Prompt
                </span>
                <p className="font-editorial text-xl font-medium text-[#1F1F1F] leading-snug">
                  {currentCard.front}
                </p>
              </div>

              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#1F1F1F] text-white rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-3">
                <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/15">
                  Answer
                </span>
                <p className="text-base font-medium whitespace-pre-line leading-relaxed">
                  {currentCard.back}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setIsFlipped(false);
                setCardIndex((i) => (i - 1 + flashcards.length) % flashcards.length);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E3E5E8] text-xs font-medium"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              onClick={() => setIsFlipped((f) => !f)}
              className="px-5 py-2 rounded-full bg-[#E8F0FE] text-[#1967D2] text-xs font-medium"
            >
              Flip
            </button>
            <button
              onClick={() => {
                setIsFlipped(false);
                setCardIndex((i) => (i + 1) % flashcards.length);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F1F1F] text-white text-xs font-medium"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 5. STUDENT ANALYSIS */}
      {activeTool === 'analysis' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E3E5E8] p-6">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#1F1F1F]">Weekly Study Activity</h3>
                  <p className="text-xs text-[#747775]">Minutes spent per day</p>
                </div>
                <span className="text-xs font-medium text-[#137333] bg-[#E6F4EA] px-2.5 py-0.5 rounded-full">
                  +14% this week
                </span>
              </div>
              <WeeklyStudyChart data={analysisData.weeklyActivity} />
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E3E5E8] p-6 flex flex-col justify-between space-y-5">
              <MasteryRing
                percentage={analysisData.overallMastery}
                label="CBSE Readiness"
                sublabel={`${analysisData.chaptersCompleted} of ${analysisData.totalChapters} chapters`}
              />
              <div className="space-y-3 pt-3 border-t border-[#F1F3F4]">
                {analysisData.subjectPerformance.map((sp) => (
                  <div key={sp.subject} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>{sp.subject}</span>
                      <span className="text-[#444746]">
                        {sp.mastery}% • Avg {sp.avgAccuracy}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F1F3F4] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${sp.mastery}%`, backgroundColor: sp.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
              <h3 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#137333]" />
                Topic Strengths
              </h3>
              {analysisData.strengths.map((s) => (
                <div
                  key={s.topic}
                  className="p-3.5 rounded-2xl bg-[#E6F4EA]/50 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-medium text-[#1F1F1F]">{s.topic}</div>
                    <div className="text-[11px] text-[#747775]">{s.subject}</div>
                  </div>
                  <span className="text-xs font-semibold text-[#137333]">{s.accuracy}%</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
              <h3 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#B06000]" />
                Areas for Improvement
              </h3>
              {analysisData.improvements.map((imp) => (
                <div key={imp.topic} className="p-3.5 rounded-2xl bg-[#FEF7E0]/60 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#1F1F1F]">{imp.topic}</span>
                    <span className="text-xs font-semibold text-[#B06000]">{imp.accuracy}%</span>
                  </div>
                  <p className="text-[11px] text-[#444746]">{imp.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
