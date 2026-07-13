const db = require("../db/queries");

async function getAccessoriesPage(req, res) {
  const searchTerm = req.query.search;

  const accessories = await db.getAllAccessories(searchTerm);

  res.render("inventory", {
    title: "Accessories",
    category: "accessory",
    inventoryItems: accessories,
    currentSearch: searchTerm,
  });
}

function getAccessoriesForm(req, res) {
  res.render("forms/accessoryForm", { title: "Add Accessory", mode: "add" });
}

async function addNewAccessory(req, res) {
  const { name, type, price, amount } = req.body;
  await db.insertNewAccessory({ name, type, price, amount });
  res.redirect("/accessories");
}

async function getAccessoryDetails(req, res) {
  const { accessoryId } = req.params;
  const accessory = await db.getAccessoryById(accessoryId);

  if (!accessory) {
    const err = new Error("Accessory not found");
    err.status = 404;
    throw err;
  }

  res.render("accessoryDetails", {
    title: `${accessory.name} Details`,
    accessory: accessory,
  });
}

async function getEditAccessoriesForm(req, res) {
  const { accessoryId } = req.params;
  const accessory = await db.getAccessoryById(accessoryId);

  if (!accessory) {
    const err = new Error("Accessory not found");
    err.status = 404;
    throw err;
  }

  res.render("forms/accessoryForm", {
    title: "Edit Accessory",
    mode: "edit",
    accessory: accessory,
  });
}

async function editAccessory(req, res) {
  const { accessoryId } = req.params;
  const { name, type, price, amount } = req.body;

  await db.updateAccessory(accessoryId, { name, type, price, amount });

  res.redirect(`/accessories/${accessoryId}`);
}

async function deleteAccessory(req, res) {
  const { accessoryId } = req.params;

  await db.deleteAccessory(accessoryId);

  res.redirect("/accessories");
}

module.exports = {
  getAccessoriesPage,
  getAccessoriesForm,
  addNewAccessory,
  getAccessoryDetails,
  getEditAccessoriesForm,
  editAccessory,
  deleteAccessory,
};
