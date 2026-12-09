import React, { useState } from 'react';
import {
  Sparkles,
  Upload,
  CheckCircle2,
  ArrowRight,
  FileText,
  BrainCircuit,
  Save,
  Send,
} from 'lucide-react';
import MindMapCanvas from '../../components/common/MindMapCanvas';
import { MOCK_TEACHING_CONTENT } from '../../data/teacherData';

export default function TeachingMaterialGen({ chapters, onSaveResource, onNavigate }) {
  const [step, setStep] = useState(1);
  const [classLevel, setClassLevel] = useState('Class 10');
  const [subject, setSubject] = useState('Science');

  const availableChapters = chapters.filter(
    (c) => c.classLevel === classLevel && c.subject === subject
  );
  const [selectedChapterId, setSelectedChapterId] = useState(
    availableChapters[0]?.id || chapters[0].id
  );
  const activeChapter =
    availableChapters.find((c) => c.id === selectedChapterId) || availableChapters[0] || chapters[0];

  const [selectedTopic, setSelectedTopic] = useState(activeChapter?.topics[0]?.title || '');
  const [uploadedFileName, setUploadedFileName] = useState('NCERT_Class10_Chapter_Notes.pdf');
  const [instructions, setInstructions] = useState(
    'Include Hinglish classroom analogy, key CBSE definitions, and 3-mark board exam tips.'
  );
  const [savedNotice, setSavedNotice] = useState('');

  const handleClassOrSubjectChange = (nextClass, nextSubj) => {
    setClassLevel(nextClass);
    setSubject(nextSubj);
    const list = chapters.filter((c) => c.classLevel === nextClass && c.subject === nextSubj);
    if (list[0]) {
      setSelectedChapterId(list[0].id);
      setSelectedTopic(list[0].topics[0]?.title || '');
    }
  };

  const mockContent = MOCK_TEACHING_CONTENT[subject] || MOCK_TEACHING_CONTENT.Science;

  const handleSave = (status) => {
    onSaveResource({
      id: `res-${Date.now()}`,
      type: 'Teaching Material',
      title: `${activeChapter.title} — ${selectedTopic || 'Teaching Pack'}`,
      classLevel,
      subject,
      chapter: `Chapter ${activeChapter.number}: ${activeChapter.title}`,
      status,
      updatedAt: 'Just now',
      nodesCount: activeChapter.mindMap?.branches?.length * 3 || 10,
      summary: `${mockContent.lessonHook} (${instructions.slice(0, 80)}...)`,
    });
    setSavedNotice(
      status === 'Published'
        ? 'Published to Teaching Resources!'
        : 'Saved as Draft in Teaching Resources.'
    );
    setTimeout(() => setSavedNotice(''), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#747775]">Educator Studio</span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            Teaching Material Generator
          </h1>
        </div>

        <div className="inline-flex items-center gap-1 bg-white p-1 rounded-full border border-[#E3E5E8] text-xs font-medium">
          {[
            { num: 1, label: 'Curriculum' },
            { num: 2, label: 'Source & Prompt' },
            { num: 3, label: 'Studio Output' },
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setStep(s.num)}
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                step === s.num
                  ? 'bg-[#1F1F1F] text-white'
                  : step > s.num
                  ? 'text-[#137333]'
                  : 'text-[#747775]'
              }`}
            >
              {s.num}. {s.label}
            </button>
          ))}
        </div>
      </div>

      {savedNotice && (
        <div className="p-4 rounded-2xl bg-[#E6F4EA] text-[#137333] text-xs font-medium flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {savedNotice}
          </span>
          <button onClick={() => onNavigate('resources')} className="underline font-semibold">
            View in Resources →
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 space-y-5 max-w-3xl">
          <h2 className="font-editorial text-xl font-medium text-[#1F1F1F]">
            1. Select Curriculum
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#444746] mb-1.5">Class</label>
              <div className="grid grid-cols-2 gap-2">
                {['Class 9', 'Class 10'].map((cls) => (
                  <button
                    key={cls}
                    onClick={() => handleClassOrSubjectChange(cls, subject)}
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
            </div>

            <div>
              <label className="block text-xs font-medium text-[#444746] mb-1.5">Subject</label>
              <div className="grid grid-cols-2 gap-2">
                {['Science', 'Mathematics'].map((subj) => (
                  <button
                    key={subj}
                    onClick={() => handleClassOrSubjectChange(classLevel, subj)}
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
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#444746] mb-1.5">Chapter</label>
              <select
                value={activeChapter?.id || ''}
                onChange={(e) => {
                  const found = availableChapters.find((c) => c.id === e.target.value);
                  setSelectedChapterId(e.target.value);
                  setSelectedTopic(found?.topics[0]?.title || '');
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E5E8] text-xs font-medium bg-[#F8F9FA]"
              >
                {availableChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    Ch. {c.number}: {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#444746] mb-1.5">Topic</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E5E8] text-xs font-medium bg-[#F8F9FA]"
              >
                {(activeChapter?.topics || []).map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
            >
              Continue <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 space-y-5 max-w-3xl">
          <h2 className="font-editorial text-xl font-medium text-[#1F1F1F]">
            2. Source Material & Instructions
          </h2>

          <label className="block border border-dashed border-[#C4C7C5] bg-[#F8F9FA] rounded-2xl p-6 text-center cursor-pointer hover:bg-[#F1F3F4]">
            <Upload className="w-6 h-6 text-[#444746] mx-auto mb-2" />
            <div className="text-xs font-medium text-[#1F1F1F]">
              Attach NCERT PDF or Classroom Notes (Optional)
            </div>
            <div className="text-[11px] text-[#747775] mt-1">
              Selected: <span className="text-[#1A73E8] font-medium">{uploadedFileName}</span>
            </div>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) setUploadedFileName(e.target.files[0].name);
              }}
            />
          </label>

          <div>
            <div className="flex justify-between text-xs font-medium text-[#444746] mb-1.5">
              <span>Teaching Instructions</span>
              <span>{instructions.length} / 300</span>
            </div>
            <textarea
              rows={3}
              maxLength={300}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full p-3.5 rounded-2xl border border-[#E3E5E8] bg-[#F8F9FA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#1A73E8]"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-full border border-[#E3E5E8] text-xs font-medium text-[#444746]"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Generate Material
            </button>
          </div>
        </div>
      )}

      {step === 3 && activeChapter && (
        <div className="space-y-5">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs text-[#747775]">
                {classLevel} • {subject} • {activeChapter.title}
              </span>
              <h2 className="font-editorial text-xl font-medium text-[#1F1F1F]">
                {selectedTopic || activeChapter.topics[0]?.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-1.5 rounded-full border border-[#E3E5E8] text-xs font-medium text-[#444746]"
              >
                Edit Inputs
              </button>
              <button
                onClick={() => handleSave('Draft')}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#E3E5E8] text-xs font-medium text-[#1F1F1F]"
              >
                <Save className="w-3.5 h-3.5" /> Save Draft
              </button>
              <button
                onClick={() => handleSave('Published')}
                className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
              >
                <Send className="w-3.5 h-3.5" /> Publish
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E3E5E8] p-5 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#747775] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Lesson Plan & Notes
              </h3>

              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E3E5E8]">
                <div className="text-xs font-semibold text-[#1A73E8]">Classroom Hook</div>
                <p className="text-xs text-[#444746] mt-1 leading-relaxed">
                  {mockContent.lessonHook}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#1F1F1F] mb-2">Learning Objectives</div>
                <ul className="space-y-1.5">
                  {mockContent.learningObjectives.map((obj) => (
                    <li key={obj} className="text-xs text-[#444746] flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#137333] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FEF7E0]/60 border border-[#F9AB00]/25">
                <div className="text-xs font-semibold text-[#B06000]">Bilingual Analogy</div>
                <p className="text-xs text-[#1F1F1F] mt-1 leading-relaxed">
                  {mockContent.bilingualExplanation}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#E6F4EA]/60 border border-[#1E8E3E]/25">
                <div className="text-xs font-semibold text-[#137333]">CBSE Marking Tip</div>
                <p className="text-xs text-[#1F1F1F] mt-1 leading-relaxed">
                  {mockContent.boardTips}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#444746]">
                <BrainCircuit className="w-4 h-4 text-[#1A73E8]" />
                Interactive Chapter Mind Map
              </div>
              <MindMapCanvas mindMap={activeChapter.mindMap} editable />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
