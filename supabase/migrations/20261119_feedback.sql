-- Site feedback: questions, comments, problems, installer interest, business listing requests, and sizer "was this helpful?" ratings.
-- Private to Jamaica Solar: anyone can submit, nobody can read with the public key.
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('question', 'feedback', 'problem', 'installer', 'listing', 'sizer')),
  message text,
  name text,
  email text,
  phone text,
  parish text,
  rating text check (rating in ('up', 'down')),
  page text,
  context jsonb,
  status text not null default 'new',
  notes text
);
alter table public.feedback enable row level security;

create policy "public can insert feedback" on public.feedback for insert to anon with check (
  status = 'new'
  and notes is null
  and coalesce(char_length(message), 0) <= 3000
  and coalesce(char_length(name), 0) <= 120
  and (email is null or (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200))
  and coalesce(char_length(phone), 0) <= 30
  and coalesce(char_length(parish), 0) <= 40
  and coalesce(char_length(page), 0) <= 300
  and (context is null or pg_column_size(context) < 4000)
  -- a rating only makes sense on sizer feedback; everything else needs a message
  and (kind = 'sizer' and rating is not null or kind <> 'sizer' and char_length(coalesce(message, '')) >= 3)
  -- installers and business listings must leave a way to reach them
  and (kind not in ('installer', 'listing') or email is not null or phone is not null)
);

create index if not exists feedback_created_idx on public.feedback (created_at desc);
