import type { createClient } from '@campuz360/auth/server';

export interface AuditWriteResult {
  error: { code?: string; message?: string } | null;
}

/** Inserts an immutable audit event and returns any Supabase error for callers to handle. */
export async function recordAudit(
  supabase: Awaited<ReturnType<typeof createClient>>,
  actorId: string,
  targetId: string | null,
  action: string,
  meta: Record<string, unknown>,
): Promise<AuditWriteResult> {
  const { error } = await supabase
    .from('audit_events')
    .insert({ actor_id: actorId, target_id: targetId, action, meta });
  return { error: error ?? null };
}
