import React, { useEffect, useState } from 'react';
import { X, Download, FileText, Globe, Code, Copy, Check, GraduationCap, Wrench, Briefcase } from 'lucide-react';
import { FullRepoAnalysis } from '../types';
import { exportReport, exportRoleReport } from '../services/api';
import { saveRoleReport } from '../services/database';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: FullRepoAnalysis;
  userId: string;
  analysisId: string | null;
}

type ExportType = 'markdown' | 'html' | 'json';
type ReportRole = 'student' | 'developer' | 'recruiter';

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  analysis,
  userId,
  analysisId,
}) => {
  const [exportType, setExportType] = useState<ExportType>('markdown');
  const [reportRole, setReportRole] = useState<ReportRole>('student');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    const loadExport = async () => {
      setLoading(true);
      setError('');

      try {
        let result: string;

        if (exportType === 'json') {
          result = JSON.stringify(analysis, null, 2);
        } else {
          result = await exportReport(exportType, analysis);
        }

        if (!cancelled) setContent(result);
      } catch (err) {
        if (!cancelled) {
          setContent('');
          setError(err instanceof Error ? err.message : 'Error generating export.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadExport();

    return () => {
      cancelled = true;
    };
  }, [isOpen, exportType, analysis]);

  const loadRoleReport = async (role: ReportRole) => {
    setReportRole(role);
    setLoading(true);
    setError('');
    setContent('');

    try {
      const result = await exportRoleReport(role, analysis);
      setContent(result);

      if (!analysisId) {
        setError('Report generated, but the analysis is not saved to your account yet.');
      } else {
        try {
          await saveRoleReport(userId, analysisId, role, result);
          console.log(`${role} report saved to Supabase.`);
        } catch (saveError) {
          console.error('Report saving failed:', saveError);
          setError('Report generated successfully, but saving it to your account failed.');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Report generation failed.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const downloadContent = (text: string, filename: string, mime: string) => {
    const blob = new Blob([text], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  const handleDownload = () => {
    if (!content) return;

    const ext = exportType === 'markdown' ? 'md' : exportType === 'html' ? 'html' : 'json';
    const mime = exportType === 'html' ? 'text/html' :
      exportType === 'json' ? 'application/json' : 'text/markdown';

    downloadContent(
      content,
      `${analysis.metadata.name}_analysis_report.${ext}`,
      mime
    );
  };

  const handleRoleDownload = () => {
    if (!content) return;

    downloadContent(
      content,
      `${analysis.metadata.name}_${reportRole}_report.md`,
      'text/markdown'
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Unable to copy. Please use the download option.');
    }
  };

  const handleOpenPrintable = () => {
    if (exportType !== 'html' || !content) return;

    const win = window.open('', '_blank');
    if (win) {
      win.document.write(content);
      win.document.close();
    }
  };

  const roleOptions = [
    { role: 'student' as const, label: 'Student', icon: GraduationCap, description: 'Project explanation, setup and viva preparation' },
    { role: 'developer' as const, label: 'Developer', icon: Wrench, description: 'Code structure, security and engineering review' },
    { role: 'recruiter' as const, label: 'Recruiter', icon: Briefcase, description: 'Technical stack and repository evidence' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl relative">

        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Intelligent GitHub Repository Analysis Reports</h3>
              <p className="text-xs text-slate-400">Generate and download repository reports</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 border-b border-slate-800 space-y-4">
          <h4 className="text-sm font-semibold text-white">Role-based reports</h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {roleOptions.map(({ role, label, icon: Icon, description }) => (
              <button
                key={role}
                onClick={() => loadRoleReport(role)}
                disabled={loading}
                className={`text-left p-4 rounded-xl border transition ${
                  reportRole === role
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-slate-700 bg-slate-950 hover:border-slate-500'
                } disabled:opacity-50`}
              >
                <Icon className="w-6 h-6 text-indigo-400 mb-2" />
                <div className="font-semibold text-white">{label} Report</div>
                <p className="text-xs text-slate-400 mt-1">{description}</p>
              </button>
            ))}
          </div>

          <button
            onClick={handleRoleDownload}
            disabled={loading || !content}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download {reportRole.charAt(0).toUpperCase() + reportRole.slice(1)} Report (.md)</span>
          </button>
        </div>

        <div className="px-6 pt-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setExportType('markdown')} className={`flex items-center space-x-2 px-3 py-2 border-b-2 text-sm ${exportType === 'markdown' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400'}`}>
              <FileText className="w-4 h-4" /><span>Markdown</span>
            </button>
            <button onClick={() => setExportType('html')} className={`flex items-center space-x-2 px-3 py-2 border-b-2 text-sm ${exportType === 'html' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400'}`}>
              <Globe className="w-4 h-4" /><span>Printable HTML / PDF</span>
            </button>
            <button onClick={() => setExportType('json')} className={`flex items-center space-x-2 px-3 py-2 border-b-2 text-sm ${exportType === 'json' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400'}`}>
              <Code className="w-4 h-4" /><span>JSON</span>
            </button>
          </div>

          <div className="flex gap-2 pb-2">
            {exportType === 'html' && (
              <button onClick={handleOpenPrintable} disabled={!content} className="px-3 py-1.5 rounded-lg text-xs bg-emerald-600/20 text-emerald-300 disabled:opacity-50">
                Open to Print / Save PDF
              </button>
            )}
            <button onClick={handleCopy} disabled={!content} className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 text-slate-200 disabled:opacity-50">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? ' Copied' : ' Copy'}
            </button>
            <button onClick={handleDownload} disabled={!content} className="px-3 py-1.5 rounded-lg text-xs bg-indigo-600 text-white disabled:opacity-50">
              <Download className="w-4 h-4 inline mr-1" />Download
            </button>
          </div>
        </div>

        <div className="p-6 flex-1 overflow-auto min-h-0">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-slate-400">
              Generating report...
            </div>
          ) : error ? (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          ) : (
            <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto max-h-[50vh] whitespace-pre-wrap select-text">
              {content || 'Select a report to preview.'}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};