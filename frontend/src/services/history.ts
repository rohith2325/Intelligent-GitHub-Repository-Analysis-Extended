import { supabase } from '../lib/supabase';
import { FullRepoAnalysis } from '../types';

export interface SavedAnalysis {
  id: string;
  result: FullRepoAnalysis;
  created_at: string;
}

// Get saved analyses belonging to the logged-in user
export async function getSavedAnalyses(
  userId: string
): Promise<SavedAnalysis[]> {
  const { data, error } = await supabase
    .from('extended_analyses')
    .select('id, result, created_at')
    .eq('user_id', userId)
    .eq('status', 'completed')
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return (data || []) as SavedAnalysis[];
}