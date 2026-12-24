create table if not exists car_price_history (
  id integer primary key autoincrement,
  airport_slug text not null,
  category text not null,
  price real not null,
  currency text not null default 'USD',
  captured_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index if not exists car_price_history_lookup on car_price_history (airport_slug, captured_at);
