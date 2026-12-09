import React, { useState } from 'react';
import {
  BookOpen,
  Menu,
  X,
  LogOut,
  ArrowLeftRight,
  Search,
} from 'lucide-react';

export default function AppShell({
  portal, // 'student' | 'teacher'
  user,
  navItems,
  activePage,
  onNavigate,
  onSwitchPortal,
  onLogout,
  searchQuery,
  onSearchChange,
  searchPlaceholder,
  classLevel,
  onClassChange,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#1F1F1F]">
      {/* NotebookLM Minimal Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F8F9FA]/95 backdrop-blur-md border-b border-[#E3E5E8] px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand + Notebook Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden p-1.5 rounded-full text-[#444746] hover:bg-[#E8EAED]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() => onNavigate(navItems[0].id)}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-8 h-8 rounded-xl bg-[#1F1F1F] text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="flex items-baseline gap-2 truncate">
              <span className="font-semibold text-sm sm:text-base tracking-tight text-[#1F1F1F]">
                MindCBSE
              </span>
              <span className="hidden sm:inline text-xs text-[#747775]">/</span>
              <span className="hidden sm:inline text-xs font-medium text-[#444746] truncate">
                {portal === 'student' ? `${classLevel} Study Notebook` : 'Educator Studio'}
              </span>
            </div>
          </button>
        </div>

        {/* Center: Clean Pill Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-white border border-[#E3E5E8] rounded-full p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#1F1F1F] text-white'
                    : 'text-[#444746] hover:text-[#1F1F1F] hover:bg-[#F1F3F4]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`ml-0.5 text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#E8EAED] text-[#444746]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Class Switcher, Portal Switch, Avatar */}
        <div className="flex items-center gap-2">
          {onSearchChange && (
            <div className="hidden xl:flex items-center relative w-48">
              <Search className="w-3.5 h-3.5 text-[#747775] absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery || ''}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder || 'Search...'}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-[#E3E5E8] rounded-full text-xs text-[#1F1F1F] placeholder:text-[#747775] focus:outline-none focus:border-[#1A73E8]"
              />
            </div>
          )}

          {portal === 'student' && onClassChange && (
            <div className="hidden sm:flex items-center bg-white border border-[#E3E5E8] rounded-full p-0.5">
              {['Class 9', 'Class 10'].map((cls) => (
                <button
                  key={cls}
                  onClick={() => onClassChange(cls)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                    classLevel === cls
                      ? 'bg-[#D3E3FD] text-[#041E49]'
                      : 'text-[#444746] hover:text-[#1F1F1F]'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={onSwitchPortal}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E3E5E8] text-xs font-medium text-[#444746] hover:bg-[#F1F3F4] hover:text-[#1F1F1F] transition-colors"
            title={`Switch to ${portal === 'student' ? 'Teacher' : 'Student'} mode`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>{portal === 'student' ? 'Teacher' : 'Student'}</span>
          </button>

          <button
            onClick={() => onNavigate('profile')}
            className="w-8 h-8 rounded-full bg-[#D3E3FD] text-[#041E49] text-xs font-semibold flex items-center justify-center hover:ring-2 hover:ring-[#1A73E8]/30 transition-all"
            title={user.name}
          >
            {user.name
              .split(' ')
              .map((w) => w[0])
              .slice(0, 2)
              .join('')}
          </button>

          <button
            onClick={onLogout}
            className="p-1.5 rounded-full text-[#747775] hover:bg-[#FCE8E6] hover:text-[#C5221F] transition-colors"
            title="Exit to Home"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E3E5E8] px-4 py-3 space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                    isActive
                      ? 'bg-[#1F1F1F] text-white'
                      : 'bg-[#F8F9FA] text-[#444746] border border-[#E3E5E8]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#F1F3F4]">
            <button
              onClick={() => {
                onSwitchPortal();
                setMobileMenuOpen(false);
              }}
              className="text-xs font-medium text-[#1A73E8]"
            >
              Switch to {portal === 'student' ? 'Teacher Studio' : 'Student Notebook'}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5">
        {children}
      </main>
    </div>
  );
}
