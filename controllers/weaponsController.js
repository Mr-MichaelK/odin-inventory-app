const db = require("../db/queries");

async function getWeaponsPage(req, res) {
  const weapons = await db.getAllWeapons();
  res.render("inventory", {
    title: "Weapons",
    category: "weapon",
    inventoryItems: weapons,
  });
}

function getWeaponsForm(req, res) {
  res.render("forms/weaponsForm");
}

async function addNewWeapon(req, res) {
  const { name, type, price, amount } = req.body;
  await db.insertNewWeapon({ name, type, price, amount });
  res.redirect("/weapons");
}

async function getWeaponDetails(req, res) {
  const { weaponId } = req.params;
  const weapon = await db.getWeaponById(weaponId);

  if (!weapon) {
    const err = new Error("Weapon not found");
    err.status = 404;
    throw err;
  }

  res.render("weaponDetails", {
    title: `${weapon.name} Details`,
    weapon: weapon,
  });
}

module.exports = {
  getWeaponsPage,
  getWeaponsForm,
  addNewWeapon,
  getWeaponDetails,
};
