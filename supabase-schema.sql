-- Run this entire script in Supabase Dashboard > SQL Editor > New query.
create table if not exists public.zenvix_conversations (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  module text not null default 'zen' check (module in ('zen','zynex','zyvex')),
  messages jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists zenvix_conversations_user_updated_idx on public.zenvix_conversations(user_id, updated_at desc);
alter table public.zenvix_conversations enable row level security;
drop policy if exists "Users can read their own conversations" on public.zenvix_conversations;
drop policy if exists "Users can insert their own conversations" on public.zenvix_conversations;
drop policy if exists "Users can update their own conversations" on public.zenvix_conversations;
drop policy if exists "Users can delete their own conversations" on public.zenvix_conversations;
create policy "Users can read their own conversations" on public.zenvix_conversations for select using (auth.uid() = user_id);
create policy "Users can insert their own conversations" on public.zenvix_conversations for insert with check (auth.uid() = user_id);
create policy "Users can update their own conversations" on public.zenvix_conversations for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete their own conversations" on public.zenvix_conversations for delete using (auth.uid() = user_id);
