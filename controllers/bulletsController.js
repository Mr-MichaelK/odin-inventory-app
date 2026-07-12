const db = require("../db/queries");

async function getBulletsPage(req, res) {
  const bullets = await db.getAllBullets();
  res.render("inventory", {
    title: "Bullets",
    category: "bullet",
    inventoryItems: bullets,
  });
}

function getBulletForm(req, res) {
  res.render("forms/bulletsForm");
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

module.exports = {
  getBulletsPage,
  getBulletForm,
  addNewBullet,
  getBulletDetails,
};
