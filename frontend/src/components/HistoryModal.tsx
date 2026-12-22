import React, { useEffect, useState } from 'react';
import { X, History, FolderGit2, Loader2 } from 'lucide-react';
import { getSavedAnalyses, SavedAnalysis } from '../services/history';
import { FullRepoAnalysis } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  onSelectAnalysis: (id: string, analysis: FullRepoAnalysis) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  userId,
  onSelectAnalysis,
}) => {
  const [items, setItems] = useState<SavedAnalysis[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const loadHistory = async () => {
      setLoading(true);
      setError('');

      try {
        const saved = await getSavedAnalyses(userId);
        setItems(saved);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load history.');
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [isOpen, userId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <History className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Analysis History</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto max-h-[65vh] space-y-3">
          {loading && (
            <div className="flex justify-center py-10 text-indigo-400">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="ml-2">Loading saved analyses...</span>
            </div>
          )}

          {error && <p className="text-sm text-red-400">{error}</p>}

          {!loading && !error && items.length === 0 && (
            <p className="text-center text-slate-400 py-10">
              No saved analyses yet. Analyze a GitHub repository to see it here.
            </p>
          )}

          {!loading && items.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectAnalysis(item.id, item.result)}
              className="w-full flex items-center gap-3 text-left p-4 rounded-xl border border-slate-800 bg-slate-950 hover:border-indigo-500 transition-colors"
            >
              <FolderGit2 className="w-5 h-5 text-indigo-400 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate">
                  {item.result?.metadata?.full_name || 'GitHub Repository'}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {new Date(item.created_at).toLocaleString()}
                </p>
              </div>
              <span className="text-xs text-indigo-400">Open</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};