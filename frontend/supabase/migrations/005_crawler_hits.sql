-- Crawler report (Admin › Crawler reports): daily request counts per known bot (search engines, AI crawlers, AI
-- assistants, SEO tools), recognised by user agent in frontend/proxy.ts. One row per Istanbul day, bot and request
-- kind. Written only through record_crawler_hit() (service_role only, so counts cannot be forged from a browser).
-- Like every other table (004), RLS is on with no policies: anon and authenticated read nothing; the admin page reads
-- through the server-side service role after requireAdminPage().

create table if not exists public.crawler_hits (
  day date not null,
  crawler text not null check (crawler ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  kind text not null check (kind in ('page', 'robots', 'sitemap', 'llms')),
  requests integer not null default 0 check (requests >= 0),
  primary key (day, crawler, kind)
);

alter table public.crawler_hits enable row level security;
revoke all on public.crawler_hits from anon, authenticated;

-- Adds one request for today's (Istanbul) row of the bot and kind.
create or replace function public.record_crawler_hit(p_crawler text, p_kind text)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if p_crawler is null or p_crawler !~ '^[a-z0-9][a-z0-9-]{0,39}$' then
    raise exception 'invalid crawler' using errcode = '22023';
  end if;
  if p_kind is null or p_kind not in ('page', 'robots', 'sitemap', 'llms') then
    raise exception 'invalid kind' using errcode = '22023';
  end if;
  insert into public.crawler_hits (day, crawler, kind, requests)
  values ((pg_catalog.now() at time zone 'Europe/Istanbul')::date, p_crawler, p_kind, 1)
  on conflict (day, crawler, kind) do update set requests = public.crawler_hits.requests + 1;
end $$;
revoke all on function public.record_crawler_hit(text, text) from public;
revoke all on function public.record_crawler_hit(text, text) from anon, authenticated;
grant execute on function public.record_crawler_hit(text, text) to service_role;
