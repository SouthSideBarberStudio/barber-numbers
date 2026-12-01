-- Barber Numbers: ejecuta este script en Supabase → SQL Editor → New query.
-- Esto crea almacenamiento por usuario; RLS impide que un usuario autenticado lea o cambie
-- los datos de otro usuario. No publiques nunca la service_role key en el frontend.
create table if not exists public.ledger_documents (
  user_id uuid not null references auth.users(id) on delete cascade,
  doc_key text not null check (doc_key = 'cfg' or doc_key ~ '^m[0-9]{4}-[0-9]{2}$'),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, doc_key)
);
alter table public.ledger_documents enable row level security;
revoke all on table public.ledger_documents from anon;
grant select, insert, update, delete on table public.ledger_documents to authenticated;
drop policy if exists "Users can read own barber ledger" on public.ledger_documents;
create policy "Users can read own barber ledger" on public.ledger_documents for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can insert own barber ledger" on public.ledger_documents;
create policy "Users can insert own barber ledger" on public.ledger_documents for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update own barber ledger" on public.ledger_documents;
create policy "Users can update own barber ledger" on public.ledger_documents for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete own barber ledger" on public.ledger_documents;
create policy "Users can delete own barber ledger" on public.ledger_documents for delete to authenticated using ((select auth.uid()) = user_id);
-- Para sincronización en tiempo real desde otra sesión/dispositivo:
alter publication supabase_realtime add table public.ledger_documents;
