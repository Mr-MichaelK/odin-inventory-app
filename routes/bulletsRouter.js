const { Router } = require("express");
const bulletsRouter = Router();
const bulletsController = require("../controllers/bulletsController");

bulletsRouter.get("/", bulletsController.getBulletsPage);

bulletsRouter.get("/add", bulletsController.getBulletForm);

bulletsRouter.post("/add", bulletsController.addNewBullet);

bulletsRouter.get("/:bulletId", bulletsController.getBulletDetails);

bulletsRouter.get("/edit/:bulletId", bulletsController.getEditBulletsForm);

bulletsRouter.post("/edit/:bulletId", bulletsController.editBullet);

bulletsRouter.post("/delete/:bulletId", bulletsController.deleteBullet);

module.exports = bulletsRouter;
