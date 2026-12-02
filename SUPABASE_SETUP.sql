-- Выполните этот SQL в Supabase: SQL Editor -> New query -> Run
create extension if not exists pgcrypto;
create table if not exists public.memory_entries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 180),
  years text not null default '' check (char_length(years) <= 180),
  place text not null default '' check (char_length(place) <= 240),
  story text not null default '' check (char_length(story) <= 5000),
  image_url text,
  created_at timestamptz not null default now()
);
alter table public.memory_entries enable row level security;
drop policy if exists "Public can read memorial entries" on public.memory_entries;
create policy "Public can read memorial entries" on public.memory_entries for select to anon, authenticated using (true);
drop policy if exists "Public can add memorial entries" on public.memory_entries;
create policy "Public can add memorial entries" on public.memory_entries for insert to anon, authenticated with check (true);
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('memory-photos', 'memory-photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public can view memorial photos" on storage.objects;
create policy "Public can view memorial photos" on storage.objects for select to anon, authenticated using (bucket_id = 'memory-photos');
drop policy if exists "Public can upload memorial photos" on storage.objects;
create policy "Public can upload memorial photos" on storage.objects for insert to anon, authenticated with check (bucket_id = 'memory-photos' and (storage.extension(name) in ('jpg','jpeg','png','webp')));
