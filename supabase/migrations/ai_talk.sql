-- AI 대화: 쓸 수 있는 보호자와 하루에 부른 횟수. 대화 내용은 저장하지 않는다
create table public.ai_use (
  parent uuid primary key references auth.users(id) on delete cascade,
  day date not null default current_date,
  n int not null default 0
);
alter table public.ai_use enable row level security;
revoke all on public.ai_use from anon, authenticated;
-- 지금 아이를 등록해 둔 보호자만 쓸 수 있다. 새로 가입한 사람은 들어 있지 않다
insert into public.ai_use (parent) select distinct parent from public.children;
-- 부를 때마다 하나씩 센다. true: 써도 됨, false: 오늘 몫을 다 씀, null: 허락받지 않은 계정
create function public.ai_take() returns boolean language sql security definer set search_path = '' as $$
  update public.ai_use set n = case when day = current_date then least(n, 200) + 1 else 1 end, day = current_date
  where parent = (select auth.uid()) returning n <= 200
$$;
revoke all on function public.ai_take() from public, anon;
grant execute on function public.ai_take() to authenticated;
