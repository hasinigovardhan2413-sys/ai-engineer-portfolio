import {type ChangeEvent, type FormEvent, useState} from 'react';
import {
  Edit3,
  ExternalLink,
  Github,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import {usePortfolio} from '../../context/PortfolioContext';
import {sanitizeExternalUrl} from '../../lib/firebase';
import {deleteProject, upsertProject} from '../../lib/portfolioService';
import {uploadProjectImage} from '../../lib/storage';
import type {ProjectCategoryName, ProjectItem} from '../../types/portfolio';

const CATEGORIES: ProjectCategoryName[] = [
  'Machine Learning',
  'Computer Vision',
  'NLP',
  'Generative AI',
  'Data Analytics',
];

export function AdminProjectsTab() {
  const {projects} = usePortfolio();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategoryName>('Machine Learning');
  const [description, setDescription] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [contribution, setContribution] = useState('');
  const [technologiesText, setTechnologiesText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [completionDate, setCompletionDate] = useState('2026');
  const [published, setPublished] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Machine Learning');
    setDescription('');
    setProblemStatement('');
    setContribution('');
    setTechnologiesText('');
    setImageUrl('');
    setGithubUrl('');
    setLiveDemoUrl('');
    setCompletionDate('2026');
    setPublished(true);
  };

  const handleEdit = (project: ProjectItem) => {
    setEditingId(project.id);
    setTitle(project.title);
    setCategory(project.category);
    setDescription(project.description);
    setProblemStatement(project.problemStatement);
    setContribution(project.contribution);
    setTechnologiesText(project.technologies.join(', '));
    setImageUrl(project.imageUrl);
    setGithubUrl(project.githubUrl);
    setLiveDemoUrl(project.liveDemoUrl);
    setCompletionDate(project.completionDate);
    setPublished(project.published);
    setFeedback(null);
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);
    setUploading(true);
    try {
      const url = await uploadProjectImage(file);
      setImageUrl(url);
      setFeedback({
        type: 'success',
        message: 'Image uploaded to Firebase Storage.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Image upload failed.',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);

    try {
      const existingRecord = editingId
        ? projects.find((p) => p.id === editingId) ?? null
        : null;

      await upsertProject(
        editingId,
        {
          published,
          title,
          category,
          description,
          problemStatement,
          contribution,
          technologies: technologiesText
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          imageUrl,
          githubUrl,
          liveDemoUrl,
          completionDate,
        },
        existingRecord,
      );

      setFeedback({
        type: 'success',
        message: editingId
          ? 'Project updated in Firestore and live on public portfolio.'
          : 'New project saved to Firestore and published live.',
      });
      resetForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to save project.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteProject(id);
      if (editingId === id) {
        resetForm();
      }
      setFeedback({
        type: 'success',
        message: 'Project deleted from Firestore.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to delete project.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-50">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Submitted projects save directly to Firestore and update the public Projects section immediately.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="proj-title" className="block text-xs font-medium text-slate-300">
                Project Title *
              </label>
              <input
                id="proj-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Transformer Document Summarizer"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-cat" className="block text-xs font-medium text-slate-300">
                  Category *
                </label>
                <select
                  id="proj-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProjectCategoryName)}
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="proj-date" className="block text-xs font-medium text-slate-300">
                  Completion Date *
                </label>
                <input
                  id="proj-date"
                  type="text"
                  required
                  value={completionDate}
                  onChange={(e) => setCompletionDate(e.target.value)}
                  placeholder="2026 or Nov 2026"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="proj-desc" className="block text-xs font-medium text-slate-300">
              Project Description / Overview *
            </label>
            <textarea
              id="proj-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Concise technical overview of what the system does."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="proj-problem" className="block text-xs font-medium text-slate-300">
                Problem Statement *
              </label>
              <textarea
                id="proj-problem"
                rows={3}
                required
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="What technical challenge or bottleneck this project addresses."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-contrib" className="block text-xs font-medium text-slate-300">
                My Contribution *
              </label>
              <textarea
                id="proj-contrib"
                rows={3}
                required
                value={contribution}
                onChange={(e) => setContribution(e.target.value)}
                placeholder="Your specific engineering implementation, pipeline design, or modeling work."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-tech" className="block text-xs font-medium text-slate-300">
              Technologies Used (comma-separated) *
            </label>
            <input
              id="proj-tech"
              type="text"
              required
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              placeholder="Python, Scikit-learn, Pandas, Matplotlib"
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="proj-img-url" className="block text-xs font-medium text-slate-300">
                Project Image (Upload to Firebase Storage or paste URL)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="proj-img-url"
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... or upload image"
                  className="flex-1 min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
                <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400 whitespace-nowrap shrink-0">
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Upload className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  )}
                  <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-github" className="block text-xs font-medium text-slate-300">
                  GitHub Repository URL
                </label>
                <input
                  id="proj-github"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="proj-demo" className="block text-xs font-medium text-slate-300">
                  Live Demo URL
                </label>
                <input
                  id="proj-demo"
                  type="url"
                  value={liveDemoUrl}
                  onChange={(e) => setLiveDemoUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-600 bg-[#060914] text-violet-600"
              />
              <span>Publish to public portfolio</span>
            </label>

            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white transition-colors"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{editingId ? 'Save Changes' : 'Add Project'}</span>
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

      {/* Existing Projects List */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <h3 className="font-display text-lg font-semibold text-slate-50">
          Managed Projects ({projects.length})
        </h3>
        <div className="mt-4 divide-y divide-slate-800">
          {projects.map((proj) => {
            const gh = sanitizeExternalUrl(proj.githubUrl);
            const demo = sanitizeExternalUrl(proj.liveDemoUrl);
            return (
              <div
                key={proj.id}
                className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="text-cyan-400 font-medium">{proj.category}</span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">{proj.completionDate}</span>
                    <span>·</span>
                    <span>{proj.published ? 'Published' : 'Draft'}</span>
                  </div>
                  <p className="mt-1 font-display text-base font-semibold text-slate-100 truncate">
                    {proj.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400 truncate">
                    {proj.technologies.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {gh && (
                    <a
                      href={gh}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${proj.title} GitHub`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-cyan-400"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${proj.title} Demo`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-cyan-400"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleEdit(proj)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(proj.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
