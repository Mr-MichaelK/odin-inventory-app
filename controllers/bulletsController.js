const db = require("../db/queries");

async function getBulletsPage(req, res) {
  const searchTerm = req.query.search;

  const bullets = await db.getAllBullets(searchTerm);

  res.render("inventory", {
    title: "Bullets",
    category: "bullet",
    inventoryItems: bullets,
    currentSearch: searchTerm,
  });
}

function getBulletForm(req, res) {
  res.render("forms/bulletForm", { title: "Add Bullet", mode: "add" });
}

async function addNewBullet(req, res) {
  const { name, pricePerBullet, amount } = req.body;
  await db.insertNewBullet({ name, pricePerBullet, amount });
  res.redirect("/bullets");
}

async function getBulletDetails(req, res) {
  const { bulletId } = req.params;
  const bullet = await db.getBulletById(bulletId);

  if (!bullet) {
    const err = new Error("Bullet not found");
    err.status = 404;
    throw err;
  }

  res.render("bulletDetails", {
    title: `${bullet.name} Details`,
    bullet: bullet,
  });
}

async function getEditBulletsForm(req, res) {
  const { bulletId } = req.params;
  const bullet = await db.getBulletById(bulletId);

  if (!bullet) {
    const err = new Error("Bullet not found");
    err.status = 404;
    throw err;
  }

  res.render("forms/bulletForm", {
    title: "Edit Bullet",
    mode: "edit",
    bullet: bullet,
  });
}

async function editBullet(req, res) {
  const { bulletId } = req.params;
  const { name, pricePerBullet, amount } = req.body;

  await db.updateBullet(bulletId, { name, pricePerBullet, amount });

  res.redirect(`/bullets/${bulletId}`);
}

async function deleteBullet(req, res) {
  const { bulletId } = req.params;

  await db.deleteBullet(bulletId);

  res.redirect("/bullets");
}

module.exports = {
  getBulletsPage,
  getBulletForm,
  addNewBullet,
  getBulletDetails,
  getEditBulletsForm,
  editBullet,
  deleteBullet,
};
