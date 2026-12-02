import {type FormEvent, useState} from 'react';
import {Edit3, ExternalLink, Loader2, Plus, Trash2} from 'lucide-react';
import {usePortfolio} from '../../context/PortfolioContext';
import {sanitizeExternalUrl} from '../../lib/firebase';
import {
  deleteAchievement,
  deleteCourse,
  upsertAchievement,
  upsertCourse,
} from '../../lib/portfolioService';
import type {AchievementItem, CourseItem} from '../../types/portfolio';

export function AdminCoursesTab() {
  const {courses} = usePortfolio();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [provider, setProvider] = useState('');
  const [completionDate, setCompletionDate] = useState('2026');
  const [certificateUrl, setCertificateUrl] = useState('');
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setProvider('');
    setCompletionDate('2026');
    setCertificateUrl('');
    setPublished(true);
  };

  const handleEdit = (course: CourseItem) => {
    setEditingId(course.id);
    setName(course.name);
    setProvider(course.provider);
    setCompletionDate(course.completionDate);
    setCertificateUrl(course.certificateUrl);
    setPublished(course.published);
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const existing = editingId
        ? courses.find((c) => c.id === editingId) ?? null
        : null;
      await upsertCourse(
        editingId,
        {published, name, provider, completionDate, certificateUrl},
        existing,
      );
      setFeedback({
        type: 'success',
        message: editingId ? 'Course updated.' : 'Course added to Firestore.',
      });
      resetForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to save course.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteCourse(id);
      if (editingId === id) resetForm();
      setFeedback({type: 'success', message: 'Course deleted.'});
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Delete failed.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-50">
              {editingId ? 'Edit Course' : 'Add Course'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Manage completed online courses, providers, dates, and certificate links.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="course-name" className="block text-xs font-medium text-slate-300">
                Course Name *
              </label>
              <input
                id="course-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Machine Learning Specialization"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="course-provider" className="block text-xs font-medium text-slate-300">
                Provider *
              </label>
              <input
                id="course-provider"
                type="text"
                required
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                placeholder="e.g. Coursera · DeepLearning.AI"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="course-date" className="block text-xs font-medium text-slate-300">
                Completion Date *
              </label>
              <input
                id="course-date"
                type="text"
                required
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                placeholder="e.g. Sept 2026"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="course-url" className="block text-xs font-medium text-slate-300">
                Certificate Link
              </label>
              <input
                id="course-url"
                type="url"
                value={certificateUrl}
                onChange={(e) => setCertificateUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-600 bg-[#060914]"
              />
              <span>Publish to public portfolio</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>{editingId ? 'Save Course' : 'Add Course'}</span>
            </button>
          </div>

          {feedback && (
            <p
              role="status"
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
                feedback.type === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {feedback.message}
            </p>
          )}
        </form>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <h3 className="font-display text-lg font-semibold text-slate-50">
          Managed Courses ({courses.length})
        </h3>
        {courses.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">No courses added yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-slate-800">
            {courses.map((course) => {
              const url = sanitizeExternalUrl(course.certificateUrl);
              return (
                <div
                  key={course.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-400">
                      <span className="text-cyan-400">{course.provider}</span> ·{' '}
                      <span className="font-mono">{course.completionDate}</span>
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-slate-100">
                      {course.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {url && (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Link</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleEdit(course)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(course.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminAchievementsTab() {
  const {achievements} = usePortfolio();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('2026');
  const [description, setDescription] = useState('');
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setIssuer('');
    setDate('2026');
    setDescription('');
    setPublished(true);
  };

  const handleEdit = (item: AchievementItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setIssuer(item.issuer);
    setDate(item.date);
    setDescription(item.description);
    setPublished(item.published);
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const existing = editingId
        ? achievements.find((a) => a.id === editingId) ?? null
        : null;
      await upsertAchievement(
        editingId,
        {published, title, issuer, date, description},
        existing,
      );
      setFeedback({
        type: 'success',
        message: editingId ? 'Achievement updated.' : 'Achievement saved to Firestore.',
      });
      resetForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteAchievement(id);
      if (editingId === id) resetForm();
      setFeedback({type: 'success', message: 'Achievement deleted.'});
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Delete failed.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-50">
              {editingId ? 'Edit Achievement' : 'Add Achievement'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Add verified awards, hackathon placements, or academic recognitions.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="ach-title" className="block text-xs font-medium text-slate-300">
                Achievement Title *
              </label>
              <input
                id="ach-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. National AI Hackathon Finalist"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="ach-issuer" className="block text-xs font-medium text-slate-300">
                Issuer / Event *
              </label>
              <input
                id="ach-issuer"
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. University / Organizer"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="ach-date" className="block text-xs font-medium text-slate-300">
                Date *
              </label>
              <input
                id="ach-date"
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Oct 2026"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ach-desc" className="block text-xs font-medium text-slate-300">
              Description *
            </label>
            <textarea
              id="ach-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief factual summary of the achievement."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-600 bg-[#060914]"
              />
              <span>Publish to public portfolio</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>{editingId ? 'Save Achievement' : 'Add Achievement'}</span>
            </button>
          </div>

          {feedback && (
            <p
              role="status"
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
                feedback.type === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {feedback.message}
            </p>
          )}
        </form>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <h3 className="font-display text-lg font-semibold text-slate-50">
          Managed Achievements ({achievements.length})
        </h3>
        {achievements.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">No achievements added yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-slate-800">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-xs text-slate-400">
                    <span className="text-cyan-400">{item.issuer}</span> ·{' '}
                    <span className="font-mono">{item.date}</span>
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-slate-100">
                    {item.title}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
