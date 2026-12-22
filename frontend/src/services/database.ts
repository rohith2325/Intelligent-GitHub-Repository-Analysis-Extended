import { supabase } from '../lib/supabase';
import { FullRepoAnalysis } from '../types';

// Save repository analysis for the logged-in user
export async function saveAnalysis(
  userId: string,
  analysis: FullRepoAnalysis
): Promise<string> {
  const metadata = analysis.metadata;

  // Save or update repository information
  const { data: repository, error: repositoryError } = await supabase
    .from('extended_repositories')
    .upsert(
      {
        user_id: userId,
        github_url: metadata.html_url,
        full_name: metadata.full_name,
        description: metadata.description,
        default_branch: metadata.default_branch,
        primary_language: analysis.technology.primary_language,
        stars: metadata.stars,
        forks: metadata.forks,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,full_name' }
    )
    .select('id')
    .single();

  if (repositoryError) throw repositoryError;

  // Save the complete analysis
  const { data: savedAnalysis, error: analysisError } = await supabase
    .from('extended_analyses')
    .insert({
      user_id: userId,
      repository_id: repository.id,
      status: 'completed',
      result: analysis,
    })
    .select('id')
    .single();

  if (analysisError) throw analysisError;

  // Record the completed analysis in history
  const { error: historyError } = await supabase
    .from('extended_analysis_history')
    .insert({
      user_id: userId,
      analysis_id: savedAnalysis.id,
      event_type: 'analysis_completed',
      details: {
        repository: metadata.full_name,
        github_url: metadata.html_url,
      },
    });

  if (historyError) throw historyError;

  return savedAnalysis.id;
}

// Save or update a role-based report
export async function saveRoleReport(
  userId: string,
  analysisId: string,
  role: 'student' | 'developer' | 'recruiter',
  content: string
): Promise<void> {
  const { error } = await supabase
    .from('extended_reports')
    .upsert(
      {
        user_id: userId,
        analysis_id: analysisId,
        report_type: role,
        content,
      },
      { onConflict: 'analysis_id,report_type' }
    );

  if (error) throw error;
}