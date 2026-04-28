-- ─────────────────────────────────────────────
-- TABLES
-- ─────────────────────────────────────────────

create table public.users (
  id         uuid references auth.users(id) on delete cascade primary key,
  email      text        not null,
  created_at timestamptz not null default now()
);

create table public.tools (
  id          serial      primary key,
  name        text        not null,
  description text        not null,
  file_url    text,
  category    text        not null check (category in ('web', 'desktop', 'mobile')),
  icon        text        not null default '🔧',
  size        text        not null default '0 MB',
  version     text        not null default 'v1.0.0',
  locked      boolean     not null default false,
  created_at  timestamptz not null default now()
);

create table public.downloads (
  id         serial      primary key,
  user_id    uuid        not null references public.users(id)  on delete cascade,
  tool_id    integer     not null references public.tools(id)  on delete cascade,
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────────

alter table public.users     enable row level security;
alter table public.tools     enable row level security;
alter table public.downloads enable row level security;

-- Users: own row only
create policy "users_select_own" on public.users for select using (auth.uid() = id);
create policy "users_update_own" on public.users for update using (auth.uid() = id);

-- Tools: anyone can read
create policy "tools_select_public" on public.tools for select using (true);

-- Downloads: own rows only
create policy "downloads_select_own" on public.downloads for select using (auth.uid() = user_id);
create policy "downloads_insert_own" on public.downloads for insert with check (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- AUTO-CREATE USER PROFILE ON SIGNUP
-- ─────────────────────────────────────────────

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─────────────────────────────────────────────
-- SEED DATA
-- ─────────────────────────────────────────────

insert into public.tools (name, description, category, icon, size, version, locked) values
  ('DevProxy CLI',   'Intercept, inspect, and replay HTTP traffic in real-time. Essential for API debugging.',        'web',     '⚡', '2.4 MB', 'v3.1.2', false),
  ('PixelCraft Pro', 'Automated screenshot diffing and visual regression testing for web UI.',                        'web',     '🎨', '8.7 MB', 'v2.0.1', false),
  ('Nexus Desktop',  'Unified developer environment with integrated terminal, notes, and Git UI.',                    'desktop', '🖥', '45 MB',  'v1.4.0', true),
  ('FluxDB Viewer',  'Cross-platform GUI for Postgres, MySQL, SQLite, and MongoDB databases.',                        'desktop', '🗄', '32 MB',  'v5.2.8', false),
  ('NativeKit iOS',  'Boilerplate + component kit for React Native iOS apps with dark mode built-in.',                'mobile',  '📱', '12 MB',  'v0.9.5', true),
  ('APIforge',       'Visual REST/GraphQL API builder with mock server and code generation.',                         'web',     '🔧', '6.1 MB', 'v4.3.0', false),
  ('Orbit Android',  'Material 3 design system starter for Android with Jetpack Compose.',                           'mobile',  '🤖', '18 MB',  'v2.1.1', false),
  ('TerminalX',      'GPU-accelerated terminal emulator with multiplexing, themes, and scripting.',                   'desktop', '🖤', '28 MB',  'v6.0.0', true),
  ('SchemaSync',     'Database schema migration tool with visual diff and rollback support.',                         'web',     '🔄', '3.9 MB', 'v1.8.3', false);
