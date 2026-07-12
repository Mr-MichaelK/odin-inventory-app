#! /usr/bin/env node

require("dotenv").config();
const { Client } = require("pg");

const SQL = `
DROP TABLE IF EXISTS weapon_accessories CASCADE;
DROP TABLE IF EXISTS weapon_bullets CASCADE;
DROP TABLE IF EXISTS accessories CASCADE;
DROP TABLE IF EXISTS bullets CASCADE;
DROP TABLE IF EXISTS weapons CASCADE;

CREATE TABLE weapons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    type VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    amount INT NOT NULL CHECK (amount >= 0)
);

CREATE TABLE bullets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    price_per_bullet DECIMAL(10, 2) NOT NULL CHECK (price_per_bullet >= 0),
    amount INT NOT NULL CHECK (amount >= 0)
);

CREATE TABLE accessories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    type VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    amount INT NOT NULL CHECK (amount >= 0)
);

CREATE TABLE weapon_bullets (
    weapon_id INT REFERENCES weapons(id) ON DELETE CASCADE,
    bullet_id INT REFERENCES bullets(id) ON DELETE CASCADE,
    PRIMARY KEY (weapon_id, bullet_id)
);

CREATE TABLE weapon_accessories (
    weapon_id INT REFERENCES weapons(id) ON DELETE CASCADE,
    accessory_id INT REFERENCES accessories(id) ON DELETE CASCADE,
    PRIMARY KEY (weapon_id, accessory_id)
);

INSERT INTO weapons (name, type, price, amount) VALUES
('M4A1 Carbine', 'Rifle', 1200.00, 15),
('Glock 19', 'Pistol', 550.00, 30),
('Remington 870', 'Shotgun', 420.00, 8);

INSERT INTO bullets (name, price_per_bullet, amount) VALUES
('5.56x45mm NATO', 0.65, 5000),
('9x19mm Parabellum', 0.35, 10000),
('12 Gauge Buckshot', 0.90, 2000);

INSERT INTO accessories (name, type, price, amount) VALUES
('Suppressor (5.56mm)', 'Attachment', 350.00, 5),
('Red Dot Sight', 'Optic', 180.00, 12),
('Tactical Plate Carrier', 'Gear', 250.00, 10);

INSERT INTO weapon_bullets (weapon_id, bullet_id) VALUES
(1, 1),
(2, 2),
(3, 3);

INSERT INTO weapon_accessories (weapon_id, accessory_id) VALUES
(1, 1),
(1, 2),
(2, 2);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
