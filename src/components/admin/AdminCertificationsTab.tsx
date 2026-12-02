import {type ChangeEvent, type FormEvent, useState} from 'react';
import {Edit3, ExternalLink, FileText, Loader2, Plus, Trash2, Upload} from 'lucide-react';
import {usePortfolio} from '../../context/PortfolioContext';
import {sanitizeExternalUrl} from '../../lib/firebase';
import {
  deleteCertification,
  upsertCertification,
} from '../../lib/portfolioService';
import {uploadCertificationAsset} from '../../lib/storage';
import type {CertificationItem} from '../../types/portfolio';

export function AdminCertificationsTab() {
  const {certifications} = usePortfolio();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [issuer, setIssuer] = useState('');
  const [completionDate, setCompletionDate] = useState('2026');
  const [assetUrl, setAssetUrl] = useState('');
  const [assetType, setAssetType] = useState<'none' | 'image' | 'pdf'>('none');
  const [verificationUrl, setVerificationUrl] = useState('');
  const [published, setPublished] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setIssuer('');
    setCompletionDate('2026');
    setAssetUrl('');
    setAssetType('none');
    setVerificationUrl('');
    setPublished(true);
  };

  const handleEdit = (cert: CertificationItem) => {
    setEditingId(cert.id);
    setName(cert.name);
    setIssuer(cert.issuer);
    setCompletionDate(cert.completionDate);
    setAssetUrl(cert.assetUrl);
    setAssetType(cert.assetType);
    setVerificationUrl(cert.verificationUrl);
    setPublished(cert.published);
    setFeedback(null);
  };

  const handleAssetUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);
    setUploading(true);
    try {
      const res = await uploadCertificationAsset(file);
      setAssetUrl(res.url);
      setAssetType(res.assetType);
      setFeedback({
        type: 'success',
        message: `Certificate ${res.assetType.toUpperCase()} uploaded to Firebase Storage.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'File upload failed.',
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
        ? certifications.find((c) => c.id === editingId) ?? null
        : null;

      const resolvedType: 'none' | 'image' | 'pdf' = !assetUrl.trim()
        ? 'none'
        : assetType === 'none'
          ? assetUrl.toLowerCase().includes('.pdf')
            ? 'pdf'
            : 'image'
          : assetType;

      await upsertCertification(
        editingId,
        {
          published,
          name,
          issuer,
          completionDate,
          assetUrl,
          assetType: resolvedType,
          verificationUrl,
        },
        existingRecord,
      );

      setFeedback({
        type: 'success',
        message: editingId
          ? 'Certification updated in Firestore.'
          : 'Certification saved to Firestore and published live.',
      });
      resetForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Failed to save certification.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    try {
      await deleteCertification(id);
      if (editingId === id) resetForm();
      setFeedback({type: 'success', message: 'Certification deleted.'});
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
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-50">
              {editingId ? 'Edit Certification' : 'Add Certification'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Upload a certificate image or PDF, attach the verification URL, and publish directly to the portfolio.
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
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="cert-name" className="block text-xs font-medium text-slate-300">
                Certification Name *
              </label>
              <input
                id="cert-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Google Cloud AI Certification"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cert-issuer" className="block text-xs font-medium text-slate-300">
                Issuing Organization *
              </label>
              <input
                id="cert-issuer"
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. Google Cloud"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cert-date" className="block text-xs font-medium text-slate-300">
                Completion Date *
              </label>
              <input
                id="cert-date"
                type="text"
                required
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                placeholder="e.g. Aug 2026"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="cert-asset" className="block text-xs font-medium text-slate-300">
                Certificate Image or PDF (Upload or paste URL)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="cert-asset"
                  type="text"
                  value={assetUrl}
                  onChange={(e) => setAssetUrl(e.target.value)}
                  placeholder="https://... or upload file"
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
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    onChange={handleAssetUpload}
                    disabled={uploading}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="cert-verify" className="block text-xs font-medium text-slate-300">
                Certificate Verification URL
              </label>
              <input
                id="cert-verify"
                type="url"
                value={verificationUrl}
                onChange={(e) => setVerificationUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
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
              <span>{editingId ? 'Save Changes' : 'Add Certification'}</span>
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
          Managed Certifications ({certifications.length})
        </h3>
        <div className="mt-4 divide-y divide-slate-800">
          {certifications.map((cert) => {
            const verify = sanitizeExternalUrl(cert.verificationUrl);
            const asset = sanitizeExternalUrl(cert.assetUrl);
            return (
              <div
                key={cert.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-xs text-slate-400">
                    <span className="text-cyan-400 font-medium">{cert.issuer}</span>
                    <span className="mx-1.5">·</span>
                    <span className="font-mono tabular-nums">{cert.completionDate}</span>
                    <span className="mx-1.5">·</span>
                    <span>{cert.published ? 'Published' : 'Draft'}</span>
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-slate-100">
                    {cert.name}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {asset && (
                    <a
                      href={asset}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Asset</span>
                    </a>
                  )}
                  {verify && (
                    <a
                      href={verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verify</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleEdit(cert)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cert.id)}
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
