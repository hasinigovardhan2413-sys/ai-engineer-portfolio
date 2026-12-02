import {type FormEvent, useState} from 'react';
import {Edit3, Loader2, Plus, Trash2} from 'lucide-react';
import {usePortfolio} from '../../context/PortfolioContext';
import {
  deleteInternship,
  deleteSkillCategory,
  upsertInternship,
  upsertSkillCategory,
} from '../../lib/portfolioService';
import type {
  InternshipItem,
  SkillCategoryItem,
  SkillCategoryName,
} from '../../types/portfolio';

const SKILL_CATEGORIES: SkillCategoryName[] = [
  'Programming',
  'AI/ML',
  'Data Science',
  'Tools',
  'Databases',
];

export function AdminInternshipsTab() {
  const {internships} = usePortfolio();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [period, setPeriod] = useState('');
  const [type, setType] = useState('Internship');
  const [summary, setSummary] = useState('');
  const [technologiesText, setTechnologiesText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setRole('');
    setOrganization('');
    setPeriod('');
    setType('Internship');
    setSummary('');
    setTechnologiesText('');
    setHighlightsText('');
    setDisplayOrder(internships.length + 1);
    setPublished(true);
  };

  const handleEdit = (item: InternshipItem) => {
    setEditingId(item.id);
    setRole(item.role);
    setOrganization(item.organization);
    setPeriod(item.period);
    setType(item.type);
    setSummary(item.summary);
    setTechnologiesText(item.technologies.join(', '));
    setHighlightsText(item.highlights.join('\n'));
    setDisplayOrder(item.displayOrder);
    setPublished(item.published);
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const existing = editingId
        ? internships.find((i) => i.id === editingId) ?? null
        : null;
      await upsertInternship(
        editingId,
        {
          published,
          role,
          organization,
          period,
          type,
          summary,
          technologies: technologiesText
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          highlights: highlightsText
            .split('\n')
            .map((h) => h.trim())
            .filter(Boolean),
          displayOrder,
        },
        existing,
      );
      setFeedback({
        type: 'success',
        message: editingId ? 'Internship updated.' : 'Internship added to Firestore.',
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
      await deleteInternship(id);
      if (editingId === id) resetForm();
      setFeedback({type: 'success', message: 'Internship deleted.'});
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
              {editingId ? 'Edit Internship' : 'Add Internship'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Manage internship timeline entries, dates, technologies, and key contributions.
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
              <label htmlFor="int-role" className="block text-xs font-medium text-slate-300">
                Role Title *
              </label>
              <input
                id="int-role"
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Machine Learning Intern"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="int-org" className="block text-xs font-medium text-slate-300">
                Organization *
              </label>
              <input
                id="int-org"
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g. Skillcraft Technology"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="int-period" className="block text-xs font-medium text-slate-300">
                Duration / Period *
              </label>
              <input
                id="int-period"
                type="text"
                required
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                placeholder="May 15, 2026 – June 14, 2026"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="int-type" className="block text-xs font-medium text-slate-300">
                  Type *
                </label>
                <input
                  id="int-type"
                  type="text"
                  required
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="int-order" className="block text-xs font-medium text-slate-300">
                  Sort Order
                </label>
                <input
                  id="int-order"
                  type="number"
                  min={0}
                  max={100}
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="int-summary" className="block text-xs font-medium text-slate-300">
              Summary *
            </label>
            <textarea
              id="int-summary"
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="int-tech" className="block text-xs font-medium text-slate-300">
              Technologies (comma-separated) *
            </label>
            <input
              id="int-tech"
              type="text"
              required
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              placeholder="Python, Scikit-learn, Matplotlib"
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="int-highlights" className="block text-xs font-medium text-slate-300">
              Key Contributions (one per line) *
            </label>
            <textarea
              id="int-highlights"
              rows={3}
              required
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
              placeholder="Built reproducible ML notebooks in Python."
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
              <span>{editingId ? 'Save Internship' : 'Add Internship'}</span>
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
          Managed Internships ({internships.length})
        </h3>
        <div className="mt-4 divide-y divide-slate-800">
          {internships.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-xs text-slate-400">
                  <span className="text-cyan-400">{item.organization}</span> ·{' '}
                  <span className="font-mono">{item.period}</span>
                </p>
                <p className="mt-1 font-display text-base font-semibold text-slate-100">
                  {item.role}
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
      </div>
    </div>
  );
}

export function AdminSkillsTab() {
  const {skills} = usePortfolio();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [category, setCategory] = useState<SkillCategoryName>('Programming');
  const [summary, setSummary] = useState('');
  const [itemsText, setItemsText] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setCategory('Programming');
    setSummary('');
    setItemsText('');
    setDisplayOrder(skills.length + 1);
    setPublished(true);
  };

  const handleEdit = (group: SkillCategoryItem) => {
    setEditingId(group.id);
    setCategory(group.category);
    setSummary(group.summary);
    setItemsText(group.items.join(', '));
    setDisplayOrder(group.displayOrder);
    setPublished(group.published);
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const existing = editingId
        ? skills.find((s) => s.id === editingId) ?? null
        : null;
      await upsertSkillCategory(
        editingId,
        {
          published,
          category,
          summary,
          items: itemsText
            .split(',')
            .map((i) => i.trim())
            .filter(Boolean),
          displayOrder,
        },
        existing,
      );
      setFeedback({
        type: 'success',
        message: editingId ? 'Skill category updated.' : 'Skill category saved.',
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
      await deleteSkillCategory(id);
      if (editingId === id) resetForm();
      setFeedback({type: 'success', message: 'Skill category removed.'});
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
              {editingId ? 'Edit Skill Category' : 'Add or Update Skill Category'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Update skills within Programming, AI/ML, Data Science, Tools, and Databases.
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
              <label htmlFor="sk-cat" className="block text-xs font-medium text-slate-300">
                Category *
              </label>
              <select
                id="sk-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategoryName)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              >
                {SKILL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sk-order" className="block text-xs font-medium text-slate-300">
                Display Order
              </label>
              <input
                id="sk-order"
                type="number"
                min={0}
                max={100}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sk-summary" className="block text-xs font-medium text-slate-300">
              Category Summary *
            </label>
            <input
              id="sk-summary"
              type="text"
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Short description of this skill domain."
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sk-items" className="block text-xs font-medium text-slate-300">
              Skills (comma-separated) *
            </label>
            <textarea
              id="sk-items"
              rows={2}
              required
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              placeholder="Python, Java, Object-Oriented Programming"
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
              <span>{editingId ? 'Save Category' : 'Add Category'}</span>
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
          Managed Skill Categories ({skills.length})
        </h3>
        <div className="mt-4 divide-y divide-slate-800">
          {skills.map((group) => (
            <div
              key={group.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-display text-base font-semibold text-slate-100">
                  {group.category}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {group.items.join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEdit(group)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(group.id)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
