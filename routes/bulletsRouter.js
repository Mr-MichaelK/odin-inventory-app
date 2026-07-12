const { Router } = require("express");
const bulletsRouter = Router();
const bulletsController = require("../controllers/bulletsController");

bulletsRouter.get("/", bulletsController.getBulletsPage);

bulletsRouter.get("/new", bulletsController.getBulletForm);

bulletsRouter.post("/new", bulletsController.addNewBullet);

bulletsRouter.get("/:bulletId", bulletsController.getBulletDetails);

module.exports = bulletsRouter;
