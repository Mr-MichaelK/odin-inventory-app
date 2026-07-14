const { Router } = require("express");
const bulletsRouter = Router();
const bulletsController = require("../controllers/bulletsController");
const { checkAdminPassword } = require("../middleware/auth");

bulletsRouter.get("/", bulletsController.getBulletsPage);

bulletsRouter.get("/add", bulletsController.getBulletForm);

bulletsRouter.get("/:bulletId", bulletsController.getBulletDetails);

bulletsRouter.get("/edit/:bulletId", bulletsController.getEditBulletsForm);

bulletsRouter.post("/add", checkAdminPassword, bulletsController.addNewBullet);

bulletsRouter.post(
  "/edit/:bulletId",
  checkAdminPassword,
  bulletsController.editBullet,
);

bulletsRouter.post(
  "/delete/:bulletId",
  checkAdminPassword,
  bulletsController.deleteBullet,
);

module.exports = bulletsRouter;
