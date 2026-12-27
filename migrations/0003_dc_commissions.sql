-- Discover Cars commissions, pushed by their affiliate callback (one row per event).
create table if not exists dc_commissions (
  id integer primary key autoincrement,
  received_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  event text not null,
  orderid text,
  commission text,
  total text,
  status text,
  data1 text,
  data2 text,
  raw text not null
);
create unique index if not exists dc_commissions_event_order on dc_commissions (event, orderid);
create index if not exists dc_commissions_received on dc_commissions (received_at);
