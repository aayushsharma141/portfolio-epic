-- CMS foundation for the personal brand platform.
-- Public visitors can read published content and submit enquiries.
-- All content mutation and private-message reads require an explicitly bootstrapped site admin.

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.site_admins enable row level security;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.site_admins where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_site_admin() from public;
-- Safe to expose to anon: it returns only whether the current session is in the admin allowlist.
grant execute on function public.is_site_admin() to anon, authenticated;

create policy "Admins can read admin membership"
  on public.site_admins for select to authenticated
  using (user_id = (select auth.uid()) or public.is_site_admin());

create table if not exists public.site_profile (
  id smallint primary key default 1 check (id = 1),
  display_name text not null default '',
  headline text not null default '',
  biography text not null default '',
  location text not null default '',
  public_email text not null default '',
  public_phone text not null default '',
  portrait_url text not null default '',
  availability text not null default '',
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (char_length(platform) between 1 and 40),
  label text not null default '',
  url text not null,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  short_description text not null default '',
  description text not null default '',
  role text not null default '',
  cover_image_url text not null default '',
  technologies text[] not null default '{}',
  live_url text not null default '',
  source_url text not null default '',
  featured boolean not null default false,
  published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  image_url text not null,
  alt_text text not null default '',
  caption text not null default '',
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 100),
  description text not null default '',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.skill_categories (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  description text not null default '',
  proficiency smallint check (proficiency between 0 and 100),
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, name)
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  organization text not null default '',
  location text not null default '',
  start_date date,
  end_date date,
  is_current boolean not null default false,
  description text not null default '',
  achievements text[] not null default '{}',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date is null or start_date is null or end_date >= start_date)
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  qualification text not null check (char_length(qualification) between 1 and 200),
  institution text not null default '',
  location text not null default '',
  start_date date,
  end_date date,
  details text not null default '',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date is null or start_date is null or end_date >= start_date)
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  issuer text not null default '',
  issued_on date,
  credential_url text not null default '',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  email text not null check (char_length(trim(email)) between 3 and 254),
  subject text not null default '' check (char_length(subject) <= 200),
  project_type text not null default '' check (char_length(project_type) <= 80),
  message text not null check (char_length(trim(message)) between 10 and 5000),
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key check (char_length(key) between 1 and 80),
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger site_profile_set_updated_at before update on public.site_profile
  for each row execute function public.set_updated_at();
create trigger social_links_set_updated_at before update on public.social_links
  for each row execute function public.set_updated_at();
create trigger projects_set_updated_at before update on public.projects
  for each row execute function public.set_updated_at();
create trigger skill_categories_set_updated_at before update on public.skill_categories
  for each row execute function public.set_updated_at();
create trigger skills_set_updated_at before update on public.skills
  for each row execute function public.set_updated_at();
create trigger experiences_set_updated_at before update on public.experiences
  for each row execute function public.set_updated_at();
create trigger education_set_updated_at before update on public.education
  for each row execute function public.set_updated_at();
create trigger certifications_set_updated_at before update on public.certifications
  for each row execute function public.set_updated_at();
create trigger messages_set_updated_at before update on public.messages
  for each row execute function public.set_updated_at();
create trigger site_settings_set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

create index if not exists projects_public_order_idx on public.projects (published, display_order);
create index if not exists project_images_project_order_idx on public.project_images (project_id, display_order);
create index if not exists skills_category_order_idx on public.skills (category_id, display_order);
create index if not exists experiences_public_order_idx on public.experiences (published, display_order);
create index if not exists education_public_order_idx on public.education (published, display_order);
create index if not exists certifications_public_order_idx on public.certifications (published, display_order);
create index if not exists messages_status_created_idx on public.messages (status, created_at desc);

alter table public.site_profile enable row level security;
alter table public.social_links enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.skill_categories enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.education enable row level security;
alter table public.certifications enable row level security;
alter table public.messages enable row level security;
alter table public.site_settings enable row level security;

-- SQL-created tables need explicit API grants as well as row-level policies.
grant usage on schema public to anon, authenticated;
grant select on public.site_profile, public.social_links, public.projects, public.project_images,
  public.skill_categories, public.skills, public.experiences, public.education,
  public.certifications, public.site_settings to anon, authenticated;
grant insert (name, email, subject, project_type, message) on public.messages to anon, authenticated;
grant select, insert, update, delete on public.site_admins, public.site_profile,
  public.social_links, public.projects, public.project_images, public.skill_categories,
  public.skills, public.experiences, public.education, public.certifications,
  public.site_settings to authenticated;
grant select, update, delete on public.messages to authenticated;

grant usage on schema storage to anon, authenticated;
grant select, insert, update, delete on storage.objects to authenticated;
grant select on storage.objects to anon;

-- Public, published-only reads.
create policy "Public can read published profile" on public.site_profile
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage profile" on public.site_profile
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published social links" on public.social_links
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage social links" on public.social_links
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published projects" on public.projects
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage projects" on public.projects
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read images for published projects" on public.project_images
  for select to anon, authenticated using (
    public.is_site_admin() or exists (
      select 1 from public.projects p where p.id = project_id and p.published
    )
  );
create policy "Admins manage project images" on public.project_images
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published skill categories" on public.skill_categories
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage skill categories" on public.skill_categories
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published skills" on public.skills
  for select to anon, authenticated using (
    public.is_site_admin() or (published and exists (
      select 1 from public.skill_categories c where c.id = category_id and c.published
    ))
  );
create policy "Admins manage skills" on public.skills
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published experiences" on public.experiences
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage experiences" on public.experiences
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published education" on public.education
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage education" on public.education
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

create policy "Public can read published certifications" on public.certifications
  for select to anon, authenticated using (published or public.is_site_admin());
create policy "Admins manage certifications" on public.certifications
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- Visitors may submit messages, but may never read them. Admin membership is required to manage them.
create policy "Visitors can submit valid enquiries" on public.messages
  for insert to anon, authenticated with check (
    status = 'new'
    and char_length(trim(name)) between 2 and 100
    and char_length(trim(email)) between 3 and 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    and char_length(trim(message)) between 10 and 5000
  );
create policy "Admins read enquiries" on public.messages
  for select to authenticated using (public.is_site_admin());
create policy "Admins update enquiries" on public.messages
  for update to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins delete enquiries" on public.messages
  for delete to authenticated using (public.is_site_admin());

create policy "Public can read public settings" on public.site_settings
  for select to anon, authenticated using (is_public or public.is_site_admin());
create policy "Admins manage settings" on public.site_settings
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- Public delivery for published portfolio media; uploads and mutations stay admin-only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view portfolio media" on storage.objects
  for select to anon, authenticated using (bucket_id = 'portfolio-media');
create policy "Admins upload portfolio media" on storage.objects
  for insert to authenticated with check (bucket_id = 'portfolio-media' and public.is_site_admin());
create policy "Admins update portfolio media" on storage.objects
  for update to authenticated using (bucket_id = 'portfolio-media' and public.is_site_admin())
  with check (bucket_id = 'portfolio-media' and public.is_site_admin());
create policy "Admins delete portfolio media" on storage.objects
  for delete to authenticated using (bucket_id = 'portfolio-media' and public.is_site_admin());

comment on table public.messages is 'Private contact enquiries. Anonymous users can insert only; site admins can read and manage.';
comment on table public.site_admins is 'Explicit allowlist of auth.users authorized to use the private CMS. Add members using a trusted Supabase SQL session.';
