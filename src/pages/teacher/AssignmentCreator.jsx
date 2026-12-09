import React, { useState } from 'react';
import { CheckCircle2, Calendar } from 'lucide-react';

export default function AssignmentCreator({ chapters, onSaveResource, onNavigate }) {
  const [title, setTitle] = useState('');
  const [classLevel, setClassLevel] = useState('Class 10');
  const [subject, setSubject] = useState('Science');
  const [chapter, setChapter] = useState('Chemical Reactions and Equations');
  const [dueDate, setDueDate] = useState('2026-12-20');
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const filteredChapters = chapters.filter(
    (c) => c.classLevel === classLevel && c.subject === subject
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Assignment title is required.');
      return;
    }
    if (!dueDate) {
      setError('Please select a due date.');
      return;
    }
    if (instructions.trim().length < 10) {
      setError('Please provide instructions (at least 10 characters).');
      return;
    }
    setError('');

    onSaveResource({
      id: `res-${Date.now()}`,
      type: 'Assignment',
      title: title.trim(),
      classLevel,
      subject,
      chapter,
      status: 'Published',
      updatedAt: `Due ${dueDate}`,
      nodesCount: 1,
      summary: instructions.trim(),
    });

    setTitle('');
    setInstructions('');
    setSuccess('Assignment saved to Teaching Resources!');
    setTimeout(() => setSuccess(''), 4000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <span className="text-xs text-[#747775]">Educator Studio</span>
        <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
          Assignment Creator
        </h1>
      </div>

      {error && (
        <div className="p-3.5 rounded-2xl bg-[#FCE8E6] text-xs font-medium text-[#C5221F]">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 rounded-2xl bg-[#E6F4EA] text-[#137333] text-xs font-medium flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {success}
          </span>
          <button onClick={() => onNavigate('resources')} className="underline font-semibold">
            View in Resources →
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 space-y-4"
      >
        <div>
          <label className="block text-xs font-medium text-[#444746] mb-1.5">
            Assignment Title *
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Balancing Redox Equations Practice Worksheet"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E5E8] bg-[#F8F9FA] text-sm focus:outline-none focus:bg-white focus:border-[#1A73E8]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#444746] mb-1.5">Class</label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E3E5E8] text-xs font-medium bg-[#F8F9FA]"
            >
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#444746] mb-1.5">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E3E5E8] text-xs font-medium bg-[#F8F9FA]"
            >
              <option value="Science">Science</option>
              <option value="Mathematics">Mathematics</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#444746] mb-1.5">Due Date *</label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#747775] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E3E5E8] bg-[#F8F9FA] text-xs font-medium"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#444746] mb-1.5">Chapter</label>
          <select
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-[#E3E5E8] text-xs font-medium bg-[#F8F9FA]"
          >
            {filteredChapters.map((c) => (
              <option key={c.id} value={c.title}>
                Ch. {c.number}: {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#444746] mb-1.5">
            Instructions *
          </label>
          <textarea
            rows={4}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Write step-by-step instructions, NCERT exercise numbers, and submission notes..."
            className="w-full p-3.5 rounded-2xl border border-[#E3E5E8] bg-[#F8F9FA] text-sm focus:outline-none focus:bg-white focus:border-[#1A73E8]"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
          >
            Publish Assignment
          </button>
        </div>
      </form>
    </div>
  );
}
