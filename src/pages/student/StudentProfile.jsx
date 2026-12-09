import React, { useState } from 'react';
import { Lock, LogOut, CheckCircle2 } from 'lucide-react';

export default function StudentProfile({ student, onUpdateStudent, onLogout }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(student.name);
  const [school, setSchool] = useState(student.school);
  const [savedMsg, setSavedMsg] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateStudent({ ...student, name, school });
    setEditing(false);
    setSavedMsg('Profile updated.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handlePwSubmit = (e) => {
    e.preventDefault();
    if (!pw.current || pw.next.length < 4 || pw.next !== pw.confirm) {
      setPwMsg('Passwords must match and be at least 4 characters.');
      return;
    }
    setPw({ current: '', next: '', confirm: '' });
    setPwMsg('Password updated.');
    setTimeout(() => setPwMsg(''), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-[#747775]">Account</span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            Student Profile
          </h1>
        </div>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E3E5E8] text-[#C5221F] text-xs font-medium hover:bg-[#FCE8E6]"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#D3E3FD] text-[#041E49] font-semibold text-base flex items-center justify-center">
              {student.name
                .split(' ')
                .map((w) => w[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#1F1F1F]">{student.name}</h2>
              <p className="text-xs text-[#444746]">
                {student.classLevel} ({student.section}) • {student.school} • Roll No. {student.rollNo}
              </p>
            </div>
          </div>
          <button
            onClick={() => setEditing((e) => !e)}
            className="px-4 py-1.5 rounded-full border border-[#E3E5E8] text-xs font-medium text-[#1F1F1F] hover:bg-[#F8F9FA]"
          >
            {editing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {savedMsg && (
          <div className="p-3 rounded-2xl bg-[#E6F4EA] text-[#137333] text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {savedMsg}
          </div>
        )}

        {editing ? (
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-[#E3E5E8] text-sm"
            />
            <input
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-[#E3E5E8] text-sm"
            />
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#1F1F1F] text-white text-xs font-medium"
              >
                Save
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#F1F3F4] text-xs">
            <div>
              <span className="text-[#747775]">Email</span>
              <p className="font-medium text-[#1F1F1F] mt-0.5">{student.email}</p>
            </div>
            <div>
              <span className="text-[#747775]">Board</span>
              <p className="font-medium text-[#1F1F1F] mt-0.5">{student.board}</p>
            </div>
            <div>
              <span className="text-[#747775]">Roll Number</span>
              <p className="font-medium text-[#1F1F1F] mt-0.5">{student.rollNo}</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#747775]" />
          Change Password
        </h3>
        {pwMsg && (
          <div className="p-3 rounded-2xl bg-[#E8F0FE] text-[#1967D2] text-xs font-medium">
            {pwMsg}
          </div>
        )}
        <form onSubmit={handlePwSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="password"
            placeholder="Current Password"
            value={pw.current}
            onChange={(e) => setPw({ ...pw, current: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-[#E3E5E8] text-xs"
          />
          <input
            type="password"
            placeholder="New Password"
            value={pw.next}
            onChange={(e) => setPw({ ...pw, next: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-[#E3E5E8] text-xs"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={pw.confirm}
            onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-[#E3E5E8] text-xs"
          />
          <div className="sm:col-span-3 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#1F1F1F] text-white text-xs font-medium"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
