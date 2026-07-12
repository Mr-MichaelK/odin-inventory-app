const db = require("../db/queries");

async function getAccessoriesPage(req, res) {
  const accessories = await db.getAllAccessories();
  res.render("inventory", {
    title: "Accessories",
    category: "accessory",
    inventoryItems: accessories,
  });
}

function getAccessoriesForm(req, res) {
  res.render("forms/accessoriesForm");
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

module.exports = {
  getAccessoriesPage,
  getAccessoriesForm,
  addNewAccessory,
  getAccessoryDetails,
};
