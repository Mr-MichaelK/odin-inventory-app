const db = require("../db/queries");

async function getWeaponsPage(req, res) {
  const searchTerm = req.query.search;

  const weapons = await db.getAllWeapons(searchTerm);

  res.render("inventory", {
    title: "Weapons",
    category: "weapon",
    inventoryItems: weapons,
    currentSearch: searchTerm,
  });
}

function getWeaponsForm(req, res) {
  res.render("forms/weaponForm", { title: "Add Weapon", mode: "add" });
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

async function getEditWeaponsForm(req, res) {
  const { weaponId } = req.params;
  const weapon = await db.getWeaponById(weaponId);

  if (!weapon) {
    const err = new Error("Weapon not found");
    err.status = 404;
    throw err;
  }

  res.render("forms/weaponForm", {
    title: "Edit Weapon",
    mode: "edit",
    weapon: weapon,
  });
}

async function editWeapon(req, res) {
  const { weaponId } = req.params;
  const { name, type, price, amount } = req.body;

  await db.updateWeapon(weaponId, { name, type, price, amount });

  res.redirect(`/weapons/${weaponId}`);
}

async function deleteWeapon(req, res) {
  const { weaponId } = req.params;

  await db.deleteWeapon(weaponId);

  res.redirect("/weapons");
}

module.exports = {
  getWeaponsPage,
  getWeaponsForm,
  addNewWeapon,
  getWeaponDetails,
  getEditWeaponsForm,
  editWeapon,
  deleteWeapon,
};
