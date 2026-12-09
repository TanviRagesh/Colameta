import React, { useState } from 'react';
import {
  BookOpen,
  ArrowRight,
  Languages,
  BrainCircuit,
  FileText,
  GraduationCap,
  Users,
  ChevronDown,
  Play,
  X,
  Check,
} from 'lucide-react';

const FAQS = [
  {
    q: 'Which classes and subjects are covered?',
    a: 'MindCBSE is built specifically for CBSE Class 9 and Class 10 Mathematics and Science, aligned with NCERT chapters and board marking schemes.',
  },
  {
    q: 'How does Indianized Multilingual Learning help?',
    a: 'You can read intuitive explanations in English, Hindi + English (Hinglish), Marathi + English, or Tamil + English — while keeping a separate, formal CBSE exam-ready English answer right beside it.',
  },
  {
    q: 'What can teachers create in the Educator Studio?',
    a: 'Teachers can generate bilingual teaching notes, edit chapter mind maps, assemble custom CBSE question papers, and create assignments — completely separated from individual student data.',
  },
  {
    q: 'Does this prototype require a backend?',
    a: 'No. Everything — quizzes, flashcards, mind maps, multilingual notes, and teacher generators — runs locally in the browser using structured CBSE sample data.',
  },
];

export default function LandingPage({ onEnterPortal, onOpenAuth }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1F1F1F]">
      {/* Minimal Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#F8F9FA]/95 backdrop-blur-md border-b border-[#E3E5E8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#1F1F1F] text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-semibold text-base tracking-tight">MindCBSE</span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#444746]">
            <a href="#features" className="hover:text-[#1F1F1F] transition-colors">
              Notebook Features
            </a>
            <a href="#portals" className="hover:text-[#1F1F1F] transition-colors">
              Student & Teacher
            </a>
            <a href="#faq" className="hover:text-[#1F1F1F] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenAuth('student')}
              className="px-4 py-2 rounded-full text-xs font-medium text-[#444746] hover:bg-[#E8EAED] transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={() => onEnterPortal('student')}
              className="px-4 py-2 rounded-full text-xs font-medium bg-[#1F1F1F] hover:bg-[#333333] text-white transition-colors"
            >
              Open Notebook
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E3E5E8] text-xs font-medium text-[#444746]">
            <span>CBSE Classes 9 & 10</span>
            <span className="text-[#C4C7C5]">•</span>
            <span>Mathematics & Science</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight text-[#1F1F1F] leading-[1.08]">
            Understand NCERT deeply,{' '}
            <span className="text-[#1A73E8]">in your own language.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#444746] max-w-2xl mx-auto leading-relaxed">
            A calm, Notebook-style learning workspace for Indian students and teachers. Pair
            everyday Hinglish & regional explanations with board-ready English answers, visual mind
            maps, and instant practice.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onEnterPortal('student')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs sm:text-sm font-medium transition-all"
            >
              Try Student Notebook
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEnterPortal('teacher')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E3E5E8] hover:border-[#C4C7C5] text-[#1F1F1F] text-xs sm:text-sm font-medium transition-all"
            >
              Open Teacher Studio
            </button>
            <button
              onClick={() => setShowDemoModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-[#1A73E8] hover:bg-[#E8F0FE] transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              How it works
            </button>
          </div>
        </div>

        {/* NotebookLM 3-Pane Preview Mockup */}
        <div className="mt-12 bg-white rounded-3xl border border-[#E3E5E8] p-3 sm:p-4 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {/* Left: Sources */}
            <div className="lg:col-span-3 bg-[#F8F9FA] rounded-2xl border border-[#E3E5E8] p-4 space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#747775]">
                Sources • Class 10
              </div>
              <div className="space-y-1.5">
                {[
                  { title: 'Ch 1. Chemical Reactions', active: true },
                  { title: 'Ch 2. Acids, Bases & Salts', active: false },
                  { title: 'Ch 4. Quadratic Equations', active: false },
                  { title: 'Ch 8. Trigonometry', active: false },
                ].map((s) => (
                  <div
                    key={s.title}
                    className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between ${
                      s.active
                        ? 'bg-[#D3E3FD]/60 text-[#041E49]'
                        : 'bg-white text-[#444746] border border-[#E3E5E8]'
                    }`}
                  >
                    <span className="truncate">{s.title}</span>
                    {s.active && <Check className="w-3.5 h-3.5 text-[#1A73E8] shrink-0" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Center: Notebook Guide */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E3E5E8] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#F1F3F4] pb-3">
                <div>
                  <span className="text-[11px] font-medium text-[#1A73E8]">
                    Notebook Guide • Redox Reactions
                  </span>
                  <h3 className="font-editorial text-lg font-medium text-[#1F1F1F]">
                    Oxidation & Reduction
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F1F3F4] text-[11px] font-medium text-[#444746]">
                  Hinglish + CBSE English
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#FEF7E0]/60 border border-[#F9AB00]/20 space-y-1">
                  <div className="text-[11px] font-semibold text-[#B06000]">
                    Hinglish Intuition
                  </div>
                  <p className="text-xs text-[#1F1F1F] leading-relaxed">
                    Oxidation matlab Oxygen ka judna! CuO + H₂ → Cu + H₂O mein H₂ oxidise hota hai.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#E6F4EA]/60 border border-[#1E8E3E]/20 space-y-1">
                  <div className="text-[11px] font-semibold text-[#137333]">
                    CBSE Exam Answer
                  </div>
                  <p className="text-xs text-[#1F1F1F] leading-relaxed">
                    CuO acts as the oxidising agent (reduced to Cu), while H₂ is the reducing agent.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Studio */}
            <div className="lg:col-span-3 bg-[#F8F9FA] rounded-2xl border border-[#E3E5E8] p-4 space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#747775]">
                Studio Tools
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['Summary', 'Mind Map', 'Quiz', 'Flashcards', 'Formulas', 'Analysis'].map(
                  (tool) => (
                    <div
                      key={tool}
                      className="bg-white border border-[#E3E5E8] rounded-xl p-2.5 text-[11px] font-medium text-[#1F1F1F] text-center"
                    >
                      {tool}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center">
              <Languages className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1F1F1F]">
              Indianized Multilingual Notes
            </h3>
            <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
              Switch seamlessly between English, Hinglish, Marathi, and Tamil to build real intuition,
              paired with a separate formal CBSE English answer.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E6F4EA] text-[#137333] flex items-center justify-center">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1F1F1F]">Interactive Mind Maps</h3>
            <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
              See an entire NCERT chapter at a glance on a clean dot-grid canvas. Collapse branches,
              zoom in, and inspect formulas on click.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF7E0] text-[#B06000] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1F1F1F]">
              Quizzes, Flashcards & Exam Prep
            </h3>
            <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
              Practice MCQs with instant explanations, flip 3D flashcards, and revise formula sheets,
              mnemonics, and board writing tips.
            </p>
          </div>
        </div>
      </section>

      {/* Two Experiences */}
      <section id="portals" className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1967D2] bg-[#E8F0FE] px-3 py-1 rounded-full">
                <GraduationCap className="w-3.5 h-3.5" /> Student Notebook
              </span>
              <h3 className="font-editorial text-2xl font-medium text-[#1F1F1F]">
                Built for calm, focused revision
              </h3>
              <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
                Select Class 9 or 10, pick Maths or Science, study chapters in your preferred
                language, and track your own topic strengths.
              </p>
            </div>
            <div>
              <button
                onClick={() => onEnterPortal('student')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
              >
                Enter Student Notebook <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E3E5E8] p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#007B83] bg-[#E4F7FB] px-3 py-1 rounded-full">
                <Users className="w-3.5 h-3.5" /> Educator Studio
              </span>
              <h3 className="font-editorial text-2xl font-medium text-[#1F1F1F]">
                Prepare lessons & tests in minutes
              </h3>
              <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
                Generate bilingual teaching notes, assemble CBSE question papers, and create class
                assignments — completely isolated from student performance data.
              </p>
            </div>
            <div>
              <button
                onClick={() => onEnterPortal('teacher')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E3E5E8] hover:bg-[#F1F3F4] text-[#1F1F1F] text-xs font-medium"
              >
                Enter Teacher Studio <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-center text-[#1F1F1F] mb-8">
          Frequently asked questions
        </h2>
        <div className="space-y-2.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-[#E3E5E8] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-medium text-[#1F1F1F]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#747775] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-[#444746] leading-relaxed border-t border-[#F1F3F4] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#E3E5E8] py-8 text-center text-xs text-[#747775]">
        MindCBSE — Indianization & Interactive Learning Platform • CBSE Class 9 & 10 Frontend Prototype
      </footer>

      {showDemoModal && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] max-w-md w-full p-6 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-xl font-medium">How MindCBSE works</h3>
              <button
                onClick={() => setShowDemoModal(false)}
                className="p-1.5 rounded-full hover:bg-[#F1F3F4]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#444746] leading-relaxed">
              The Student Notebook uses a 3-pane workspace: pick your NCERT chapter on the left,
              read multilingual notes & exam answers in the center, and launch Mind Maps, Quizzes,
              Flashcards, or Analysis from the Studio on the right.
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setShowDemoModal(false);
                  onEnterPortal('student');
                }}
                className="px-5 py-2 rounded-full bg-[#1F1F1F] text-white text-xs font-medium"
              >
                Open Student Notebook
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
