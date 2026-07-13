const pool = require("./pool");
const Weapon = require("../models/Weapon");
const Bullet = require("../models/Bullet");
const Accessory = require("../models/Accessory");

async function getAllWeapons(searchTerm) {
  if (searchTerm) {
    const { rows } = await pool.query(
      "SELECT * FROM weapons WHERE name ILIKE $1 ORDER BY id ASC;",
      [`%${searchTerm}%`],
    );
    return Weapon.mapMany(rows);
  }
  const { rows } = await pool.query("SELECT * FROM weapons ORDER BY id ASC;");
  return Weapon.mapMany(rows);
}

async function getAllBullets(searchTerm) {
  if (searchTerm) {
    const { rows } = await pool.query(
      "SELECT * FROM bullets WHERE name ILIKE $1 ORDER BY id ASC;",
      [`%${searchTerm}%`],
    );
    return Bullet.mapMany(rows);
  }
  const { rows } = await pool.query("SELECT * FROM bullets ORDER BY id ASC;");
  return Bullet.mapMany(rows);
}

async function getAllAccessories(searchTerm) {
  if (searchTerm) {
    const { rows } = await pool.query(
      "SELECT * FROM accessories WHERE name ILIKE $1 ORDER BY id ASC;",
      [`%${searchTerm}%`],
    );
    return Accessory.mapMany(rows);
  }
  const { rows } = await pool.query(
    "SELECT * FROM accessories ORDER BY id ASC;",
  );
  return Accessory.mapMany(rows);
}

async function insertNewWeapon({ name, type, price, amount }) {
  await pool.query(
    "INSERT INTO weapons (name, type, price, amount) VALUES ($1, $2, $3, $4);",
    [name, type, price, amount],
  );
}

async function insertNewBullet({ name, pricePerBullet, amount }) {
  await pool.query(
    "INSERT INTO bullets (name, price_per_bullet, amount) VALUES ($1, $2, $3);",
    [name, pricePerBullet, amount],
  );
}

async function insertNewAccessory({ name, type, price, amount }) {
  await pool.query(
    "INSERT INTO accessories (name, type, price, amount) VALUES ($1, $2, $3, $4);",
    [name, type, price, amount],
  );
}

async function getWeaponById(id) {
  const { rows } = await pool.query("SELECT * FROM weapons WHERE id = $1;", [
    id,
  ]);
  return new Weapon(rows[0]);
}

async function getBulletById(id) {
  const { rows } = await pool.query("SELECT * FROM bullets WHERE id = $1;", [
    id,
  ]);
  return new Bullet(rows[0]);
}

async function getAccessoryById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM accessories WHERE id = $1;",
    [id],
  );
  return new Accessory(rows[0]);
}

async function updateWeapon(id, { name, type, price, amount }) {
  await pool.query(
    "UPDATE weapons SET name = $1, type = $2, price = $3, amount = $4 WHERE id = $5;",
    [name, type, price, amount, id],
  );
}

async function updateBullet(id, { name, pricePerBullet, amount }) {
  await pool.query(
    "UPDATE bullets SET name = $1, price_per_bullet = $2, amount = $3 WHERE id = $4;",
    [name, pricePerBullet, amount, id],
  );
}

async function updateAccessory(id, { name, type, price, amount }) {
  await pool.query(
    "UPDATE accessories SET name = $1, type = $2, price = $3, amount = $4 WHERE id = $5;",
    [name, type, price, amount, id],
  );
}

async function deleteWeapon(id) {
  await pool.query("DELETE FROM weapons WHERE id = $1;", [id]);
}

async function deleteBullet(id) {
  await pool.query("DELETE FROM bullets WHERE id = $1;", [id]);
}

async function deleteAccessory(id) {
  await pool.query("DELETE FROM accessories WHERE id = $1;", [id]);
}

module.exports = {
  getAllWeapons,
  getAllBullets,
  getAllAccessories,
  insertNewWeapon,
  insertNewBullet,
  insertNewAccessory,
  getWeaponById,
  getBulletById,
  getAccessoryById,
  updateWeapon,
  updateBullet,
  updateAccessory,
  deleteWeapon,
  deleteBullet,
  deleteAccessory,
};
