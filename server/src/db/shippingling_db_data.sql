
-- Data for ships
INSERT INTO ships (id, name, type, capacity, registry) VALUES
(10, 'LANCY', 'TAGBOT', 250, 'KANI'),
(11, 'LANCELOT', 'FASTCRAPT', 260, 'pamana'),
(12, 'KIRBY', 'TANKER', 250, '12345'),
(13, 'JEROM', 'TANKER', 260, '123456'),
(14, 'LANCEYSHIPPING LINE', 'fasrcrap', 250, '123456');

-- Data for routes
INSERT INTO routes (id, origin, destination, duration_days) VALUES
(8, 'AURELIO', 'DINAGAT ISLANDS', 123),
(9, 'SAN JOSE', 'SURIGAO', 22),
(10, 'SURIGAO', 'SAN JOSE', 12),
(11, 'CEBU', 'SURIGAO', 23),
(12, 'CAGAYAN', 'SURIGAO', 25);

-- Data for schedules
INSERT INTO schedules (id, ship_id, route_id, departure_at, arrival_at) VALUES
(9, 10, 8, '2026-04-07 07:01:00', '2026-04-07 07:01:00'),
(10, 11, 9, '2026-04-07 07:01:00', '2026-04-07 07:01:00'),
(11, 12, 10, '2026-04-07 07:02:00', '2026-04-07 07:02:00'),
(12, 13, 11, '2026-04-07 07:02:00', '2026-04-07 07:02:00'),
(13, 14, 12, '2026-04-07 07:02:00', '2026-04-07 07:02:00');
