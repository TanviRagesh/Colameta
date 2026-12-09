import React, { useState } from 'react';
import { Lock, LogOut, CheckCircle2, Settings } from 'lucide-react';

export default function TeacherProfile({ teacher, onUpdateTeacher, onLogout }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(teacher.name);
  const [designation, setDesignation] = useState(teacher.designation);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateTeacher({ ...teacher, name, designation });
    setEditing(false);
    setSavedMsg('Educator profile updated.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-[#747775]">Account</span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            Educator Profile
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
            <div className="w-12 h-12 rounded-full bg-[#E4F7FB] text-[#007B83] font-semibold text-base flex items-center justify-center">
              PV
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#1F1F1F]">{teacher.name}</h2>
              <p className="text-xs text-[#444746]">
                {teacher.designation} • {teacher.school}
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
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-[#E3E5E8] text-sm"
            />
            <input
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#F1F3F4] text-xs">
            <div>
              <span className="text-[#747775]">Email</span>
              <p className="font-medium text-[#1F1F1F] mt-0.5">{teacher.email}</p>
            </div>
            <div>
              <span className="text-[#747775]">Classes & Board</span>
              <p className="font-medium text-[#1F1F1F] mt-0.5">{teacher.classes}</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
        <h3 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
          <Settings className="w-4 h-4 text-[#747775]" />
          Preferences
        </h3>
        <div className="flex items-center justify-between py-1">
          <div>
            <div className="text-xs font-medium text-[#1F1F1F]">Email Notifications</div>
            <div className="text-[11px] text-[#747775]">Receive CBSE curriculum updates</div>
          </div>
          <input
            type="checkbox"
            checked={teacher.emailNotifications}
            onChange={(e) =>
              onUpdateTeacher({ ...teacher, emailNotifications: e.target.checked })
            }
            className="w-4 h-4 accent-[#1F1F1F]"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-2">
        <h3 className="text-sm font-semibold text-[#1F1F1F] flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#747775]" />
          Security
        </h3>
        <p className="text-xs text-[#444746]">
          Demo educator session active. Password changes are simulated in this frontend prototype.
        </p>
      </div>
    </div>
  );
}
