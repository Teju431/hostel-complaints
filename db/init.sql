-- Runs once, when PostgreSQL starts with an empty data folder.

CREATE TABLE complaints (
  id          SERIAL PRIMARY KEY,
  room        TEXT NOT NULL,
  category    TEXT NOT NULL,
  description TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'open'
);

INSERT INTO complaints (room, category, description, status) VALUES
  ('A-104', 'Electrical', 'Ceiling fan does not turn on', 'open'),
  ('B-212', 'Plumbing', 'Bathroom tap leaks all night', 'resolved'),
  ('A-018', 'Wi-Fi', 'No signal after 10 pm', 'open'),
  ('C-305', 'Furniture', 'Cupboard door hinge is broken', 'open'),
  ('B-110', 'Mess', 'Drinking water cooler is not cold', 'resolved');
