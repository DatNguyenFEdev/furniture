CREATE TABLE consultations (
  request_id TEXT NOT NULL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  building_type TEXT NOT NULL,
  budget TEXT NOT NULL,
  message TEXT NOT NULL,
  consent INTEGER NOT NULL CHECK (consent = 1),
  received_at TEXT NOT NULL
);
