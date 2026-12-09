import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AuthPage({ initialRole = 'student', onLogin, onBackToLanding }) {
  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState(
    initialRole === 'student' ? 'aarav.sharma@cbse.edu.in' : 'priya.verma@cbse.edu.in'
  );
  const [password, setPassword] = useState('cbse2025');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setEmail(nextRole === 'student' ? 'aarav.sharma@cbse.edu.in' : 'priya.verma@cbse.edu.in');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md space-y-4">
        <button
          onClick={onBackToLanding}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#444746] hover:text-[#1F1F1F]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to MindCBSE
        </button>

        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#1F1F1F] text-white flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-semibold text-base text-[#1F1F1F]">MindCBSE</span>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#F1F3F4] text-[#444746]">
              {role === 'student' ? 'Student Notebook' : 'Educator Studio'}
            </span>
          </div>

          <div>
            <h1 className="font-editorial text-2xl font-medium text-[#1F1F1F]">
              {role === 'student' ? 'Sign in to your notebook' : 'Sign in to Educator Studio'}
            </h1>
            <p className="text-xs text-[#444746] mt-1">
              {role === 'student'
                ? 'Continue your CBSE Class 9 & 10 studies.'
                : 'Manage teaching notes, question papers, and assignments.'}
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-[#FCE8E6] text-[#C5221F] text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#444746] mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8F9FA] border border-[#E3E5E8] rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#1A73E8]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#444746] mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 pr-10 py-2.5 bg-[#F8F9FA] border border-[#E3E5E8] rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#1A73E8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#747775]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#1F1F1F] hover:bg-[#333333] text-white font-medium text-sm rounded-full transition-colors flex items-center justify-center gap-2"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-3 border-t border-[#F1F3F4] text-center text-xs">
            <button
              onClick={() => handleRoleSwitch(role === 'student' ? 'teacher' : 'student')}
              className="text-[#1A73E8] font-medium hover:underline"
            >
              {role === 'student'
                ? 'Educator? Switch to Teacher Studio →'
                : 'Student? Switch to Student Notebook →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
