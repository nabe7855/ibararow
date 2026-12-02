create table public.posts (
  id bigint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) > 0),
  excerpt text not null default '',
  body text not null check (length(trim(body)) > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  constraint published_posts_have_date check (status <> 'published' or published_at is not null)
);
alter table public.posts enable row level security;
revoke all on public.posts from public, anon, authenticated;
grant select on public.posts to anon, authenticated;
create policy "Visitors see published posts only"
  on public.posts for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create index posts_publication_index
  on public.posts (published_at desc, slug)
  where status = 'published';
