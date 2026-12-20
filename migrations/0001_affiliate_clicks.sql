create table if not exists affiliate_clicks (
  id integer primary key autoincrement,
  partner text not null,
  kind text not null,
  slug text not null,
  placement text not null,
  clicked_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  suspect integer not null default 0,
  ua text,
  sec_fetch_site text,
  sec_fetch_mode text,
  country text
);
create index if not exists affiliate_clicks_lookup on affiliate_clicks (kind, slug, clicked_at);
