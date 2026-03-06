-- Run this in your Supabase SQL Editor to set up the database

-- Dreams table
create table if not exists public.dreams (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null default 'Untitled Dream',
  transcript text not null,
  raw_audio_url text,
  analysis jsonb,
  mood text[] default '{}',
  symbols text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Dream scenes table
create table if not exists public.dream_scenes (
  id uuid default gen_random_uuid() primary key,
  dream_id uuid references public.dreams(id) on delete cascade not null,
  scene_order integer not null default 1,
  description text not null,
  image_prompt text not null,
  image_url text,
  created_at timestamptz default now()
);

-- Indexes
create index if not exists idx_dreams_user_id on public.dreams(user_id);
create index if not exists idx_dreams_created_at on public.dreams(created_at desc);
create index if not exists idx_dream_scenes_dream_id on public.dream_scenes(dream_id);

-- RLS policies
alter table public.dreams enable row level security;
alter table public.dream_scenes enable row level security;

-- Users can only see their own dreams
create policy "Users can view own dreams"
  on public.dreams for select
  using (auth.uid() = user_id);

create policy "Users can insert own dreams"
  on public.dreams for insert
  with check (auth.uid() = user_id);

create policy "Users can update own dreams"
  on public.dreams for update
  using (auth.uid() = user_id);

create policy "Users can delete own dreams"
  on public.dreams for delete
  using (auth.uid() = user_id);

-- Users can see scenes of their own dreams
create policy "Users can view own dream scenes"
  on public.dream_scenes for select
  using (
    exists (
      select 1 from public.dreams
      where dreams.id = dream_scenes.dream_id
      and dreams.user_id = auth.uid()
    )
  );

create policy "Users can insert own dream scenes"
  on public.dream_scenes for insert
  with check (
    exists (
      select 1 from public.dreams
      where dreams.id = dream_scenes.dream_id
      and dreams.user_id = auth.uid()
    )
  );

-- Updated_at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_dreams_updated
  before update on public.dreams
  for each row execute function public.handle_updated_at();
