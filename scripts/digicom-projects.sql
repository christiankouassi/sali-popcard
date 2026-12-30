create table public.digicom_projects(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.users(id) on delete cascade,
 service text not null check(service in ('web','branding','social-media','ia-solutions')),
 title text not null check(length(title) between 2 and 140),
 brief jsonb not null,
 stage smallint not null default 0 check(stage between 0 and 5),
 updated_at timestamptz not null default now(), created_at timestamptz not null default now());
create index digicom_projects_owner on public.digicom_projects(user_id,updated_at desc);
create table public.digicom_updates(
 id bigint generated always as identity primary key,
 project_id uuid not null references public.digicom_projects(id) on delete cascade,
 team boolean not null default false,
 actor uuid references public.users(id) on delete set null,
 stage smallint not null check(stage between 0 and 5),
 note text not null, url text, created_at timestamptz not null default now());
create index digicom_history on public.digicom_updates(project_id,id desc);
alter table public.digicom_projects enable row level security;
alter table public.digicom_updates enable row level security;
revoke all on public.digicom_projects,public.digicom_updates from anon,authenticated,public;