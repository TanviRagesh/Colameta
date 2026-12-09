import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  GraduationCap,
  Bookmark,
  User,
  FileText,
  ClipboardList,
  FolderKanban,
  Flame,
} from 'lucide-react';

import { CHAPTERS } from './data/curriculumData';
import {
  INITIAL_STUDENT_PROFILE,
  STUDENT_ANALYSIS,
  INITIAL_BOOKMARKS,
} from './data/studentData';
import { INITIAL_TEACHER_PROFILE, INITIAL_TEACHER_RESOURCES } from './data/teacherData';

import AppShell from './components/common/AppShell';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';

import StudentDashboard from './pages/student/StudentDashboard';
import ChapterList from './pages/student/ChapterList';
import ChapterLearning from './pages/student/ChapterLearning';
import AIToolsHub from './pages/student/AIToolsHub';
import ExamPrepPage from './pages/student/ExamPrepPage';
import BookmarksPage from './pages/student/BookmarksPage';
import StudentProfile from './pages/student/StudentProfile';

import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeachingMaterialGen from './pages/teacher/TeachingMaterialGen';
import QuestionPaperGen from './pages/teacher/QuestionPaperGen';
import AssignmentCreator from './pages/teacher/AssignmentCreator';
import TeachingResources from './pages/teacher/TeachingResources';
import TeacherProfile from './pages/teacher/TeacherProfile';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'auth' | 'student' | 'teacher'
  const [authRole, setAuthRole] = useState('student');

  // Student State
  const [student, setStudent] = useState(INITIAL_STUDENT_PROFILE);
  const [classLevel, setClassLevel] = useState('Class 10');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [studentPage, setStudentPage] = useState('dashboard');
  const [activeChapterId, setActiveChapterId] = useState(CHAPTERS[0].id);
  const [activeAiTool, setActiveAiTool] = useState('mindmap');
  const [language, setLanguage] = useState('hindi');
  const [bookmarks, setBookmarks] = useState(INITIAL_BOOKMARKS);
  const [studentSearch, setStudentSearch] = useState('');

  // Teacher State
  const [teacher, setTeacher] = useState(INITIAL_TEACHER_PROFILE);
  const [teacherPage, setTeacherPage] = useState('dashboard');
  const [teacherResources, setTeacherResources] = useState(INITIAL_TEACHER_RESOURCES);
  const [teacherSearch, setTeacherSearch] = useState('');

  // Handlers
  const handleOpenChapter = (chapterId) => {
    setActiveChapterId(chapterId);
    setStudentPage('chapter-learning');
  };

  const handleOpenAiTool = (toolId, chapterId) => {
    if (chapterId) setActiveChapterId(chapterId);
    setActiveAiTool(toolId);
    setStudentPage('ai-tools');
  };

  const handleOpenExamPrep = (chapterId) => {
    if (chapterId) setActiveChapterId(chapterId);
    setStudentPage('exam-prep');
  };

  const handleToggleBookmark = (chapter) => {
    const exists = bookmarks.some((b) => b.chapterId === chapter.id);
    if (exists) {
      setBookmarks((prev) => prev.filter((b) => b.chapterId !== chapter.id));
    } else {
      setBookmarks((prev) => [
        {
          id: `bm-${Date.now()}`,
          type: 'Mind Map',
          chapterId: chapter.id,
          title: chapter.title,
          subtitle: `${chapter.topics.length} Topics • ${chapter.weightage}`,
          classLevel: chapter.classLevel,
          subject: chapter.subject,
          readTime: 'Saved just now',
        },
        ...prev,
      ]);
    }
  };

  const handleSaveTeacherResource = (newRes) => {
    setTeacherResources((prev) => [newRes, ...prev]);
  };

  const handleToggleResourceStatus = (id) => {
    setTeacherResources((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Published' ? 'Draft' : 'Published' } : r
      )
    );
  };

  const handleDeleteResource = (id) => {
    setTeacherResources((prev) => prev.filter((r) => r.id !== id));
  };

  // Landing & Auth views
  if (view === 'landing') {
    return (
      <LandingPage
        onEnterPortal={(portal) => setView(portal)}
        onOpenAuth={(role) => {
          setAuthRole(role);
          setView('auth');
        }}
      />
    );
  }

  if (view === 'auth') {
    return (
      <AuthPage
        initialRole={authRole}
        onLogin={(role) => setView(role)}
        onBackToLanding={() => setView('landing')}
      />
    );
  }

  // Student Portal
  if (view === 'student') {
    const studentNav = [
      { id: 'dashboard', label: 'Notebook', icon: LayoutDashboard },
      { id: 'chapters', label: 'Chapters', icon: BookOpen },
      { id: 'ai-tools', label: 'Studio', icon: Sparkles },
      { id: 'exam-prep', label: 'Exam Prep', icon: GraduationCap },
      { id: 'bookmarks', label: 'Saved', icon: Bookmark, badge: bookmarks.length },
    ];

    const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];

    const studentSidebarCard = (
      <div className="p-3.5 rounded-2xl bg-[#F0F3FF] border border-[#B4C5FF]/70 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#004AC6]">
          <span className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            Board Exam Prep
          </span>
          <span>{student.streakDays}d</span>
        </div>
        <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
          <div className="h-full bg-[#2563EB] w-[68%] rounded-full" />
        </div>
        <p className="text-[11px] text-[#434655]">68% CBSE Readiness • Keep going!</p>
      </div>
    );

    return (
      <AppShell
        portal="student"
        user={student}
        navItems={studentNav}
        activePage={studentPage === 'chapter-learning' ? 'chapters' : studentPage}
        onNavigate={(page) => setStudentPage(page)}
        onSwitchPortal={() => setView('teacher')}
        onLogout={() => setView('landing')}
        searchQuery={studentSearch}
        onSearchChange={(q) => {
          setStudentSearch(q);
          if (q.trim() && studentPage === 'dashboard') {
            setStudentPage('chapters');
          }
        }}
        searchPlaceholder="Search chapters, formulas, or topics..."
        classLevel={classLevel}
        onClassChange={(cls) => {
          setClassLevel(cls);
          const firstForClass = CHAPTERS.find((c) => c.classLevel === cls);
          if (firstForClass) setActiveChapterId(firstForClass.id);
        }}
        sidebarCard={studentSidebarCard}
      >
        {studentPage === 'dashboard' && (
          <StudentDashboard
            student={student}
            classLevel={classLevel}
            onClassChange={setClassLevel}
            selectedSubject={selectedSubject}
            onSubjectChange={setSelectedSubject}
            chapters={CHAPTERS}
            onOpenChapter={handleOpenChapter}
            onNavigate={setStudentPage}
            onOpenAiTool={handleOpenAiTool}
          />
        )}

        {studentPage === 'chapters' && (
          <ChapterList
            chapters={CHAPTERS}
            classLevel={classLevel}
            onClassChange={setClassLevel}
            selectedSubject={selectedSubject}
            onSubjectChange={setSelectedSubject}
            searchQuery={studentSearch}
            onOpenChapter={handleOpenChapter}
            onOpenAiTool={handleOpenAiTool}
          />
        )}

        {studentPage === 'chapter-learning' && (
          <ChapterLearning
            chapter={activeChapter}
            language={language}
            onLanguageChange={setLanguage}
            isBookmarked={bookmarks.some((b) => b.chapterId === activeChapter.id)}
            onToggleBookmark={handleToggleBookmark}
            onBack={() => setStudentPage('chapters')}
            onOpenAiTool={handleOpenAiTool}
            onOpenExamPrep={handleOpenExamPrep}
          />
        )}

        {studentPage === 'ai-tools' && (
          <AIToolsHub
            chapters={CHAPTERS}
            activeTool={activeAiTool}
            onToolChange={setActiveAiTool}
            selectedChapterId={activeChapterId}
            onChapterChange={setActiveChapterId}
            analysisData={STUDENT_ANALYSIS}
          />
        )}

        {studentPage === 'exam-prep' && (
          <ExamPrepPage
            chapters={CHAPTERS}
            selectedChapterId={activeChapterId}
            onChapterChange={setActiveChapterId}
          />
        )}

        {studentPage === 'bookmarks' && (
          <BookmarksPage
            bookmarks={bookmarks}
            onRemoveBookmark={(id) =>
              setBookmarks((prev) => prev.filter((b) => b.id !== id))
            }
            onOpenChapter={handleOpenChapter}
            onOpenAiTool={handleOpenAiTool}
          />
        )}

        {studentPage === 'profile' && (
          <StudentProfile
            student={student}
            onUpdateStudent={setStudent}
            onLogout={() => setView('landing')}
          />
        )}
      </AppShell>
    );
  }

  // Teacher Portal
  const teacherNav = [
    { id: 'dashboard', label: 'Studio', icon: LayoutDashboard },
    { id: 'material-gen', label: 'Material', icon: Sparkles },
    { id: 'question-paper', label: 'Paper', icon: FileText },
    { id: 'assignment-creator', label: 'Assignments', icon: ClipboardList },
    {
      id: 'resources',
      label: 'Resources',
      icon: FolderKanban,
      badge: teacherResources.length,
    },
  ];

  const teacherSidebarCard = (
    <div className="p-3.5 rounded-2xl bg-[#ACEDFF]/30 border border-[#06B6D4]/30 space-y-1.5">
      <div className="text-xs font-bold text-[#00687A]">Educator Studio</div>
      <p className="text-[11px] text-[#434655] leading-relaxed">
        Create CBSE Class 9 & 10 materials. Student progress data is isolated.
      </p>
    </div>
  );

  return (
    <AppShell
      portal="teacher"
      user={teacher}
      navItems={teacherNav}
      activePage={teacherPage}
      onNavigate={(page) => setTeacherPage(page)}
      onSwitchPortal={() => setView('student')}
      onLogout={() => setView('landing')}
      searchQuery={teacherSearch}
      onSearchChange={(q) => {
        setTeacherSearch(q);
        if (q.trim() && teacherPage === 'dashboard') {
          setTeacherPage('resources');
        }
      }}
      searchPlaceholder="Search teaching resources, papers..."
      sidebarCard={teacherSidebarCard}
    >
      {teacherPage === 'dashboard' && (
        <TeacherDashboard
          teacher={teacher}
          resources={teacherResources}
          onNavigate={setTeacherPage}
        />
      )}

      {teacherPage === 'material-gen' && (
        <TeachingMaterialGen
          chapters={CHAPTERS}
          onSaveResource={handleSaveTeacherResource}
          onNavigate={setTeacherPage}
        />
      )}

      {teacherPage === 'question-paper' && (
        <QuestionPaperGen
          onSaveResource={handleSaveTeacherResource}
          onNavigate={setTeacherPage}
        />
      )}

      {teacherPage === 'assignment-creator' && (
        <AssignmentCreator
          chapters={CHAPTERS}
          onSaveResource={handleSaveTeacherResource}
          onNavigate={setTeacherPage}
        />
      )}

      {teacherPage === 'resources' && (
        <TeachingResources
          resources={teacherResources}
          searchQuery={teacherSearch}
          onToggleStatus={handleToggleResourceStatus}
          onDeleteResource={handleDeleteResource}
          onNavigate={setTeacherPage}
        />
      )}

      {teacherPage === 'profile' && (
        <TeacherProfile
          teacher={teacher}
          onUpdateTeacher={setTeacher}
          onLogout={() => setView('landing')}
        />
      )}
    </AppShell>
  );
}
